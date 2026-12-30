// Adapted from archi-online (MIT). See LICENSE.txt.
import { parseFontStyle } from "../../font-style";
import { isElementType, isRelationshipType } from "../../metamodel";
import { parseLegendFeature } from "../../legend";
import {
  ARCHIMATE_NS,
  childText,
  intAttr,
  parseBounds,
  parseDocumentation,
  feature,
  intFeature,
  parseNodeStyle,
  parseProperties,
  strAttr,
  typeOf
} from "./xml";
class ArchimateParseError extends Error {
}
const DEFAULT_SIZES = {
  DiagramObject: { width: 120, height: 55 },
  Group: { width: 400, height: 140 },
  Note: { width: 185, height: 80 },
  DiagramModelReference: { width: 200, height: 140 },
  DiagramModelImage: { width: 120, height: 80 }
};
function parseArchimate(xml, reservedIds) {
  let counter = 0;
  function idOf(el) {
    const explicit = el.getAttribute("id");
    if (explicit) return explicit;
    let id;
    do {
      id = "_auto" + ++counter;
    } while (reservedIds.has(id));
    return id;
  }
  const doc = xml;
  const root = doc.documentElement;
  if (root.localName !== "model" || root.namespaceURI !== ARCHIMATE_NS) {
    throw new ArchimateParseError("Not an Archi .archimate model file");
  }
  const state = {
    info: {
      id: idOf(root),
      name: root.getAttribute("name") ?? "Model",
      documentation: childText(root, "purpose"),
      properties: parseProperties(root),
      metadata: parseNativeMetadata(root),
      language: feature(root, "exchangeLanguage"),
      version: root.getAttribute("version") ?? void 0
    },
    profiles: {},
    assets: {},
    folders: {},
    rootFolderIds: [],
    elements: {},
    relationships: {},
    views: {},
    nodes: {},
    connections: {}
  };
  const targetOrder = /* @__PURE__ */ new Map();
  function readTargetOrder(el, connectableId) {
    const value = el.getAttribute("targetConnections");
    if (value !== null) targetOrder.set(connectableId, value.split(/\s+/).filter(Boolean));
  }
  function parseConnection(el, ownerId, viewId) {
    const id = idOf(el);
    if (state.connections[id] || state.nodes[id]) {
      throw new ArchimateParseError(`Duplicate diagram object id: ${id}`);
    }
    const bendpoints = [];
    for (const child of el.children) {
      if (child.localName !== "bendpoint") continue;
      const num = (name) => {
        const value = child.getAttribute(name);
        return value === null ? 0 : parseInt(value, 10);
      };
      bendpoints.push({
        startX: num("startX"),
        startY: num("startY"),
        endX: num("endX"),
        endY: num("endY")
      });
    }
    const relationshipId = el.getAttribute("archimateRelationship") ?? void 0;
    const conn = {
      id,
      viewId,
      connType: relationshipId ? "relationship" : "plain",
      relationshipId,
      name: el.getAttribute("name") ?? "",
      documentation: parseDocumentation(el),
      properties: parseProperties(el),
      sourceConnectionIds: [],
      targetConnectionIds: [],
      sourceId: el.getAttribute("source") ?? ownerId,
      targetId: el.getAttribute("target") ?? "",
      connectionType: relationshipId ? void 0 : intAttr(el, "type") ?? 0,
      nameVisible: feature(el, "nameVisible") !== "false",
      bendpoints,
      lineColor: strAttr(el, "lineColor"),
      fontColor: strAttr(el, "fontColor"),
      font: strAttr(el, "font"),
      fontStyle: void 0,
      lineWidth: intAttr(el, "lineWidth"),
      textPosition: intAttr(el, "textPosition"),
      labelExpression: feature(el, "labelExpression"),
      lineStyle: intFeature(el, "lineStyle"),
      fontAlpha: intFeature(el, "fontAlpha")
    };
    conn.fontStyle = parseFontStyle(conn.font);
    state.connections[id] = conn;
    readTargetOrder(el, id);
    for (const child of el.children) {
      if (child.localName === "sourceConnection") {
        conn.sourceConnectionIds.push(parseConnection(child, id, viewId));
      }
    }
    return id;
  }
  function parseViewNode(el, viewId, parentId) {
    const t = typeOf(el);
    const id = idOf(el);
    const legendFeature = t === "Note" ? feature(el, "legend") : void 0;
    const base = {
      id,
      viewId,
      parentId,
      bounds: parseBounds(
        el,
        legendFeature === void 0 ? DEFAULT_SIZES[t] ?? DEFAULT_SIZES.DiagramObject : { width: 210, height: 320 }
      ),
      childIds: [],
      sourceConnectionIds: [],
      targetConnectionIds: []
    };
    let node;
    if (t === "DiagramObject") {
      const elementId = el.getAttribute("archimateElement");
      if (!elementId) return null;
      node = { ...base, nodeType: "element", elementId, figureType: intAttr(el, "type") };
    } else if (t === "Group") {
      node = {
        ...base,
        nodeType: "group",
        name: el.getAttribute("name") ?? "",
        documentation: parseDocumentation(el),
        properties: parseProperties(el),
        borderType: intAttr(el, "borderType")
      };
    } else if (t === "Note") {
      node = {
        ...base,
        nodeType: "note",
        name: strAttr(el, "name"),
        content: childText(el, "content"),
        properties: parseProperties(el),
        legendOptions: legendFeature === void 0 ? void 0 : parseLegendFeature(legendFeature),
        borderType: intAttr(el, "borderType")
      };
    } else if (t === "DiagramModelReference") {
      const refViewId = el.getAttribute("model");
      if (!refViewId) return null;
      node = { ...base, nodeType: "ref", refViewId };
    } else if (t === "DiagramModelImage") {
      const imagePath = el.getAttribute("imagePath");
      if (!imagePath) return null;
      node = { ...base, nodeType: "image", imagePath };
    } else {
      return null;
    }
    if (state.nodes[id] || state.connections[id]) {
      throw new ArchimateParseError(`Duplicate diagram object id: ${id}`);
    }
    parseNodeStyle(el, node);
    node.imagePath = strAttr(el, "imagePath") ?? node.imagePath;
    node.imageSource = node.imageSource ?? intAttr(el, "imageSource");
    node.imagePosition = intAttr(el, "imagePosition");
    readTargetOrder(el, id);
    state.nodes[id] = node;
    for (const child of el.children) {
      if (child.localName === "child") {
        const childId = parseViewNode(child, viewId, id);
        if (childId) node.childIds.push(childId);
      } else if (child.localName === "sourceConnection") {
        node.sourceConnectionIds.push(parseConnection(child, id, viewId));
      }
    }
    return id;
  }
  function parseView(el, folderId) {
    const id = idOf(el);
    const view = {
      id,
      kind: "view",
      name: el.getAttribute("name") ?? "",
      documentation: parseDocumentation(el),
      properties: parseProperties(el),
      folderId,
      viewpoint: strAttr(el, "viewpoint"),
      childIds: [],
      connectionRouterType: parseConnectionRouterType(el)
    };
    for (const child of el.children) {
      if (child.localName === "child") {
        const childId = parseViewNode(child, id, id);
        if (childId) view.childIds.push(childId);
      }
    }
    return view;
  }
  function parseFolder(el, parentId) {
    const id = idOf(el);
    const folder = {
      id,
      kind: "folder",
      name: el.getAttribute("name") ?? "",
      folderType: el.getAttribute("type") ?? void 0,
      documentation: parseDocumentation(el),
      properties: parseProperties(el),
      labelExpression: feature(el, "labelExpression"),
      parentId,
      folderIds: [],
      itemIds: []
    };
    state.folders[id] = folder;
    for (const child of el.children) {
      if (child.localName === "folder") {
        const sub = parseFolder(child, id);
        folder.folderIds.push(sub.id);
      } else if (child.localName === "element") {
        const t = typeOf(child);
        if (t === "ArchimateDiagramModel") {
          const view = parseView(child, id);
          state.views[view.id] = view;
          folder.itemIds.push(view.id);
        } else if (isRelationshipType(t)) {
          const cid = idOf(child);
          const rel = {
            id: cid,
            kind: "relationship",
            type: t,
            name: child.getAttribute("name") ?? "",
            documentation: parseDocumentation(child),
            properties: parseProperties(child),
            profileIds: (child.getAttribute("profiles") ?? "").split(/\s+/).filter(Boolean),
            folderId: id,
            sourceId: child.getAttribute("source") ?? "",
            targetId: child.getAttribute("target") ?? "",
            accessType: intAttr(child, "accessType"),
            strength: strAttr(child, "strength"),
            directed: child.getAttribute("directed") === "true" ? true : void 0
          };
          state.relationships[cid] = rel;
          folder.itemIds.push(cid);
        } else if (isElementType(t) || !/Model$/.test(t)) {
          const cid = idOf(child);
          const element = {
            id: cid,
            kind: "element",
            type: t,
            name: child.getAttribute("name") ?? "",
            documentation: parseDocumentation(child),
            properties: parseProperties(child),
            profileIds: (child.getAttribute("profiles") ?? "").split(/\s+/).filter(Boolean),
            folderId: id,
            junctionType: t === "Junction" ? child.getAttribute("type") === "or" ? "or" : "and" : void 0
          };
          state.elements[cid] = element;
          folder.itemIds.push(cid);
        }
      }
    }
    return folder;
  }
  for (const child of root.children) {
    if (child.localName === "profile") {
      const conceptType = child.getAttribute("conceptType") ?? "";
      if (!isElementType(conceptType) && !isRelationshipType(conceptType)) continue;
      const id = idOf(child);
      const profile = {
        id,
        name: child.getAttribute("name") ?? "",
        conceptType,
        specialization: child.getAttribute("specialization") !== "false",
        imagePath: strAttr(child, "imagePath")
      };
      state.profiles[id] = profile;
    } else if (child.localName === "folder") {
      const folder = parseFolder(child, null);
      state.rootFolderIds.push(folder.id);
    }
  }
  return state;
}
function parseConnectionRouterType(el) {
  const value = intAttr(el, "connectionRouterType");
  return value === 0 || value === 2 ? value : void 0;
}
function parseNativeMetadata(root) {
  const raw = feature(root, "dublinCoreMetadata");
  if (!raw) return [];
  try {
    const value = JSON.parse(raw);
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}
export {
  ArchimateParseError,
  parseArchimate
};
