// Adapté de archi-online (MIT), voir LICENSE.txt. Généré par docs/migration/generate.js.
const DUBLIN_CORE_FIELDS = [
  "title",
  "creator",
  "subject",
  "description",
  "publisher",
  "contributor",
  "date",
  "type",
  "format",
  "identifier",
  "source",
  "language",
  "relation",
  "coverage",
  "rights"
];
const PLAIN_CONNECTION_TYPE = {
  TARGET_FILLED: 1,
  DASHED: 2,
  DOTTED: 4,
  SOURCE_FILLED: 8,
  TARGET_HOLLOW: 16,
  SOURCE_HOLLOW: 32,
  TARGET_OPEN: 64,
  SOURCE_OPEN: 128
};
const PLAIN_CONNECTION_LINE_MASK = PLAIN_CONNECTION_TYPE.DASHED | PLAIN_CONNECTION_TYPE.DOTTED;
const PLAIN_CONNECTION_SOURCE_ARROW_MASK = PLAIN_CONNECTION_TYPE.SOURCE_FILLED | PLAIN_CONNECTION_TYPE.SOURCE_HOLLOW | PLAIN_CONNECTION_TYPE.SOURCE_OPEN;
const PLAIN_CONNECTION_TARGET_ARROW_MASK = PLAIN_CONNECTION_TYPE.TARGET_FILLED | PLAIN_CONNECTION_TYPE.TARGET_HOLLOW | PLAIN_CONNECTION_TYPE.TARGET_OPEN;
function getConnectable(state, id) {
  return state.nodes[id] ?? state.connections[id];
}
function resolveSemanticEndpoint(state, id) {
  const connectable = getConnectable(state, id);
  if (!connectable) return void 0;
  if ("nodeType" in connectable) {
    return connectable.nodeType === "element" ? state.elements[connectable.elementId] : void 0;
  }
  return connectable.connType === "relationship" && connectable.relationshipId ? state.relationships[connectable.relationshipId] : void 0;
}
const getSemanticEndpoint = resolveSemanticEndpoint;
function connectableConceptId(state, id) {
  return resolveSemanticEndpoint(state, id)?.id;
}
function relationshipConnectionEndpointError(state, connection) {
  if (connection.connType !== "relationship") return void 0;
  const relationship = connection.relationshipId ? state.relationships[connection.relationshipId] : void 0;
  if (!relationship) {
    return `Relationship connection has no semantic relationship: ${connection.id}`;
  }
  const sourceConceptId = connectableConceptId(state, connection.sourceId);
  const targetConceptId = connectableConceptId(state, connection.targetId);
  if (sourceConceptId !== relationship.sourceId || targetConceptId !== relationship.targetId) {
    return `Relationship connection semantic endpoint mismatch: ${connection.id} expected ${relationship.sourceId} -> ${relationship.targetId}, received ${sourceConceptId ?? "(none)"} -> ${targetConceptId ?? "(none)"}`;
  }
  return void 0;
}
function connectionGraphError(state) {
  for (const connection of Object.values(state.connections)) {
    const source = getConnectable(state, connection.sourceId);
    const target = getConnectable(state, connection.targetId);
    if (!source) {
      return `Connection endpoint missing: ${connection.id} source ${connection.sourceId}`;
    }
    if (!target) {
      return `Connection endpoint missing: ${connection.id} target ${connection.targetId}`;
    }
    if (source.viewId !== connection.viewId || target.viewId !== connection.viewId) {
      return `Connection endpoint belongs to another view: ${connection.id}`;
    }
  }
  const visiting = /* @__PURE__ */ new Set();
  const visited = /* @__PURE__ */ new Set();
  const visit = (connectionId) => {
    if (visiting.has(connectionId)) return `Connection endpoint cycle: ${connectionId}`;
    if (visited.has(connectionId)) return void 0;
    const connection = state.connections[connectionId];
    if (!connection) return void 0;
    visiting.add(connectionId);
    for (const endpointId of [connection.sourceId, connection.targetId]) {
      if (!state.connections[endpointId]) continue;
      const error = visit(endpointId);
      if (error) return error;
    }
    visiting.delete(connectionId);
    visited.add(connectionId);
    return void 0;
  };
  for (const connectionId of Object.keys(state.connections)) {
    const error = visit(connectionId);
    if (error) return error;
  }
  for (const connection of Object.values(state.connections)) {
    const semanticError = relationshipConnectionEndpointError(state, connection);
    if (semanticError) return semanticError;
  }
  return void 0;
}
function getItem(state, id) {
  return state.elements[id] ?? state.relationships[id] ?? state.views[id] ?? state.folders[id] ?? getConnectable(state, id);
}
function getConcept(state, id) {
  return state.elements[id] ?? state.relationships[id];
}
function absoluteBounds(state, nodeId) {
  const node = state.nodes[nodeId];
  if (!node) return { x: 0, y: 0, width: 0, height: 0 };
  let { x, y } = node.bounds;
  let parent = state.nodes[node.parentId];
  while (parent) {
    x += parent.bounds.x;
    y += parent.bounds.y;
    parent = state.nodes[parent.parentId];
  }
  return { x, y, width: node.bounds.width, height: node.bounds.height };
}
function centerOf(b) {
  return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
}
export {
  DUBLIN_CORE_FIELDS,
  PLAIN_CONNECTION_LINE_MASK,
  PLAIN_CONNECTION_SOURCE_ARROW_MASK,
  PLAIN_CONNECTION_TARGET_ARROW_MASK,
  PLAIN_CONNECTION_TYPE,
  absoluteBounds,
  centerOf,
  connectableConceptId,
  connectionGraphError,
  getConcept,
  getConnectable,
  getItem,
  getSemanticEndpoint,
  relationshipConnectionEndpointError,
  resolveSemanticEndpoint
};
