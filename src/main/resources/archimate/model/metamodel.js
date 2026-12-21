// Adapté de archi-online (MIT), voir LICENSE.txt. Généré par docs/migration/generate.js.
const LAYER_FILL = {
  strategy: "#f5deaa",
  business: "#ffffb5",
  application: "#b5ffff",
  technology: "#c9e7b7",
  physical: "#c9e7b7",
  motivation: "#ccccff",
  implementation_migration: "#ffe0e0",
  other: "#ffffff"
};
const E = (arr) => arr;
const ELEMENT_TYPE_NAMES = E([
  // Strategy
  "Resource",
  "Capability",
  "CourseOfAction",
  "ValueStream",
  // Business
  "BusinessActor",
  "BusinessRole",
  "BusinessCollaboration",
  "BusinessInterface",
  "BusinessProcess",
  "BusinessFunction",
  "BusinessInteraction",
  "BusinessEvent",
  "BusinessService",
  "BusinessObject",
  "Contract",
  "Representation",
  "Product",
  // Application
  "ApplicationComponent",
  "ApplicationCollaboration",
  "ApplicationInterface",
  "ApplicationFunction",
  "ApplicationInteraction",
  "ApplicationProcess",
  "ApplicationEvent",
  "ApplicationService",
  "DataObject",
  // Technology
  "Node",
  "Device",
  "SystemSoftware",
  "TechnologyCollaboration",
  "TechnologyInterface",
  "Path",
  "CommunicationNetwork",
  "TechnologyFunction",
  "TechnologyProcess",
  "TechnologyInteraction",
  "TechnologyEvent",
  "TechnologyService",
  "Artifact",
  // Physical
  "Equipment",
  "Facility",
  "DistributionNetwork",
  "Material",
  // Motivation
  "Stakeholder",
  "Driver",
  "Assessment",
  "Goal",
  "Outcome",
  "Principle",
  "Requirement",
  "Constraint",
  "Meaning",
  "Value",
  // Implementation & Migration
  "WorkPackage",
  "Deliverable",
  "ImplementationEvent",
  "Plateau",
  "Gap",
  // Other
  "Location",
  "Grouping",
  "Junction"
]);
const RELATIONSHIP_TYPE_NAMES = E([
  "CompositionRelationship",
  "AggregationRelationship",
  "AssignmentRelationship",
  "RealizationRelationship",
  "ServingRelationship",
  "AccessRelationship",
  "InfluenceRelationship",
  "TriggeringRelationship",
  "FlowRelationship",
  "SpecializationRelationship",
  "AssociationRelationship"
]);
const RELATIONSHIP_LETTER = {
  AccessRelationship: "a",
  CompositionRelationship: "c",
  FlowRelationship: "f",
  AggregationRelationship: "g",
  AssignmentRelationship: "i",
  InfluenceRelationship: "n",
  AssociationRelationship: "o",
  RealizationRelationship: "r",
  SpecializationRelationship: "s",
  TriggeringRelationship: "t",
  ServingRelationship: "v"
};
const RELATIONSHIP_TYPES = [
  { type: "CompositionRelationship", label: "Composition" },
  { type: "AggregationRelationship", label: "Aggregation" },
  { type: "AssignmentRelationship", label: "Assignment" },
  { type: "RealizationRelationship", label: "Realization" },
  { type: "ServingRelationship", label: "Serving" },
  { type: "AccessRelationship", label: "Access" },
  { type: "InfluenceRelationship", label: "Influence" },
  { type: "TriggeringRelationship", label: "Triggering" },
  { type: "FlowRelationship", label: "Flow" },
  { type: "SpecializationRelationship", label: "Specialization" },
  { type: "AssociationRelationship", label: "Association" }
];
const layerOf = {
  Resource: "strategy",
  Capability: "strategy",
  CourseOfAction: "strategy",
  ValueStream: "strategy",
  BusinessActor: "business",
  BusinessRole: "business",
  BusinessCollaboration: "business",
  BusinessInterface: "business",
  BusinessProcess: "business",
  BusinessFunction: "business",
  BusinessInteraction: "business",
  BusinessEvent: "business",
  BusinessService: "business",
  BusinessObject: "business",
  Contract: "business",
  Representation: "business",
  Product: "business",
  ApplicationComponent: "application",
  ApplicationCollaboration: "application",
  ApplicationInterface: "application",
  ApplicationFunction: "application",
  ApplicationInteraction: "application",
  ApplicationProcess: "application",
  ApplicationEvent: "application",
  ApplicationService: "application",
  DataObject: "application",
  Node: "technology",
  Device: "technology",
  SystemSoftware: "technology",
  TechnologyCollaboration: "technology",
  TechnologyInterface: "technology",
  Path: "technology",
  CommunicationNetwork: "technology",
  TechnologyFunction: "technology",
  TechnologyProcess: "technology",
  TechnologyInteraction: "technology",
  TechnologyEvent: "technology",
  TechnologyService: "technology",
  Artifact: "technology",
  Equipment: "physical",
  Facility: "physical",
  DistributionNetwork: "physical",
  Material: "physical",
  Stakeholder: "motivation",
  Driver: "motivation",
  Assessment: "motivation",
  Goal: "motivation",
  Outcome: "motivation",
  Principle: "motivation",
  Requirement: "motivation",
  Constraint: "motivation",
  Meaning: "motivation",
  Value: "motivation",
  WorkPackage: "implementation_migration",
  Deliverable: "implementation_migration",
  ImplementationEvent: "implementation_migration",
  Plateau: "implementation_migration",
  Gap: "implementation_migration",
  Location: "other",
  Grouping: "other",
  Junction: "other"
};
const SPECIAL_FILL = {
  Location: "#edcfe2",
  Grouping: "#ffffff",
  Junction: "#000000"
};
function labelFor(type) {
  const words = type.replace(/([a-z])([A-Z])/g, "$1 $2").split(" ");
  return words.map((w) => w === "Of" ? "of" : w).join(" ").replace(" Relationship", "");
}
const ELEMENT_TYPES = ELEMENT_TYPE_NAMES.map((type) => ({
  type,
  label: labelFor(type),
  layer: layerOf[type],
  fill: SPECIAL_FILL[type] ?? LAYER_FILL[layerOf[type]],
  width: type === "Junction" ? 15 : 120,
  height: type === "Junction" ? 15 : 55
}));
const ELEMENT_TYPE_MAP = Object.fromEntries(
  ELEMENT_TYPES.map((d) => [d.type, d])
);
function isElementType(type) {
  return type in ELEMENT_TYPE_MAP;
}
function isRelationshipType(type) {
  return type in RELATIONSHIP_LETTER;
}
function toKebab(type) {
  return type.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}
const kebabToType = /* @__PURE__ */ new Map();
for (const t of [...ELEMENT_TYPE_NAMES, ...RELATIONSHIP_TYPE_NAMES]) {
  kebabToType.set(toKebab(t), t);
}
function fromKebab(kebab) {
  return kebabToType.get(kebab);
}
function relationshipLabel(type) {
  return labelFor(type);
}
function elementLabel(type) {
  return ELEMENT_TYPE_MAP[type].label;
}
const LAYERS = [
  { layer: "strategy", label: "Strategy" },
  { layer: "business", label: "Business" },
  { layer: "application", label: "Application" },
  { layer: "technology", label: "Technology" },
  { layer: "physical", label: "Physical" },
  { layer: "motivation", label: "Motivation" },
  { layer: "implementation_migration", label: "Implementation & Migration" },
  { layer: "other", label: "Other" }
];
export {
  ELEMENT_TYPES,
  ELEMENT_TYPE_MAP,
  ELEMENT_TYPE_NAMES,
  LAYERS,
  LAYER_FILL,
  RELATIONSHIP_LETTER,
  RELATIONSHIP_TYPES,
  RELATIONSHIP_TYPE_NAMES,
  elementLabel,
  fromKebab,
  isElementType,
  isRelationshipType,
  relationshipLabel,
  toKebab
};
