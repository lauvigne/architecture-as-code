// Adapté de archi-online (MIT), voir LICENSE.txt. Généré par docs/migration/generate.js.
import { relationsMatrix } from "./data/relations-matrix";
import { isAllowedRelationshipInViewpoint } from "./data/viewpoints";
import {
  RELATIONSHIP_LETTER,
  RELATIONSHIP_TYPE_NAMES,
  isRelationshipType
} from "./metamodel";
function matrixKey(conceptType) {
  return isRelationshipType(conceptType) ? "Relationship" : conceptType;
}
function isAllowedRelationship(relType, sourceType, targetType) {
  const allowed = relationsMatrix[matrixKey(sourceType)]?.[matrixKey(targetType)];
  return allowed !== void 0 && allowed.includes(RELATIONSHIP_LETTER[relType]);
}
function validRelationshipTypes(sourceType, targetType) {
  const allowed = relationsMatrix[matrixKey(sourceType)]?.[matrixKey(targetType)];
  if (!allowed) return [];
  return RELATIONSHIP_TYPE_NAMES.filter((t) => allowed.includes(RELATIONSHIP_LETTER[t]));
}
function incidentRelationships(model, conceptId) {
  return Object.values(model.relationships).filter(
    (relationship) => relationship.sourceId === conceptId || relationship.targetId === conceptId
  );
}
function isAllowedForEndpointInstances(model, relationshipType, source, target) {
  if (!model) return true;
  const sourceElement = source.resolveInstance === false ? void 0 : model.elements[source.conceptId];
  const targetElement = target.resolveInstance === false ? void 0 : model.elements[target.conceptId];
  const sourceType = sourceElement?.type ?? source.conceptType;
  const targetType = targetElement?.type ?? target.conceptType;
  if (sourceElement?.type === "Junction") {
    for (const relationship of Object.values(model.relationships)) {
      if (relationship.targetId !== sourceElement.id) continue;
      const indirectSource = model.elements[relationship.sourceId];
      if (!indirectSource || !isAllowedRelationship(relationshipType, indirectSource.type, targetType)) {
        return false;
      }
    }
    if (incidentRelationships(model, sourceElement.id).some(
      (relationship) => relationship.type !== relationshipType
    )) {
      return false;
    }
  }
  if (targetElement?.type === "Junction") {
    for (const relationship of Object.values(model.relationships)) {
      if (relationship.sourceId !== targetElement.id) continue;
      const indirectTarget = model.elements[relationship.targetId];
      if (!indirectTarget || !isAllowedRelationship(relationshipType, sourceType, indirectTarget.type)) {
        return false;
      }
    }
    if (incidentRelationships(model, targetElement.id).some(
      (relationship) => relationship.type !== relationshipType
    )) {
      return false;
    }
  }
  return true;
}
function enumerateRelationshipCandidates(source, target, viewpointId, relationshipTypes = RELATIONSHIP_TYPE_NAMES, model) {
  return relationshipTypes.filter(
    (relationshipType) => isAllowedRelationshipInViewpoint(viewpointId, relationshipType) && isAllowedRelationship(relationshipType, source.conceptType, target.conceptType) && isAllowedForEndpointInstances(model, relationshipType, source, target)
  ).map((relationshipType) => ({
    relationshipType,
    sourceConceptId: source.conceptId,
    targetConceptId: target.conceptId,
    ...source.nodeId ? { sourceNodeId: source.nodeId } : {},
    ...target.nodeId ? { targetNodeId: target.nodeId } : {}
  }));
}
export {
  enumerateRelationshipCandidates,
  isAllowedRelationship,
  validRelationshipTypes
};
