/*! MIT License

Copyright (c) 2013-2026 Phillip Beauvoir, Jean-Baptiste Sarrodie, The Open Group

Copyright (c) 2026 Archi Online contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
 */
;(function(factory){
if(typeof module==='object'&&module.exports)module.exports=factory();else if(typeof define==='function'&&define.amd)define([],factory);else globalThis.ArchiMate=factory()
})(function(){function require(name){throw Error(name)} const module={exports:{}},exports=module.exports;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main/archimate/index.js
var index_exports = {};
__export(index_exports, {
  catalog: () => catalog,
  computeView: () => computeView,
  normalize: () => normalize,
  render: () => render,
  toSVG: () => toSVG,
  validate: () => validate,
  viewsFor: () => viewsFor
});
module.exports = __toCommonJS(index_exports);

// src/main/resources/archimate/model/metamodel.js
var LAYER_FILL = {
  strategy: "#f5deaa",
  business: "#ffffb5",
  application: "#b5ffff",
  technology: "#c9e7b7",
  physical: "#c9e7b7",
  motivation: "#ccccff",
  implementation_migration: "#ffe0e0",
  other: "#ffffff"
};
var E = (arr) => arr;
var ELEMENT_TYPE_NAMES = E([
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
var RELATIONSHIP_TYPE_NAMES = E([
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
var RELATIONSHIP_LETTER = {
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
var layerOf = {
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
var SPECIAL_FILL = {
  Location: "#edcfe2",
  Grouping: "#ffffff",
  Junction: "#000000"
};
function labelFor(type) {
  const words = type.replace(/([a-z])([A-Z])/g, "$1 $2").split(" ");
  return words.map((w) => w === "Of" ? "of" : w).join(" ").replace(" Relationship", "");
}
var ELEMENT_TYPES = ELEMENT_TYPE_NAMES.map((type) => ({
  type,
  label: labelFor(type),
  layer: layerOf[type],
  fill: SPECIAL_FILL[type] ?? LAYER_FILL[layerOf[type]],
  width: type === "Junction" ? 15 : 120,
  height: type === "Junction" ? 15 : 55
}));
var ELEMENT_TYPE_MAP = Object.fromEntries(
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
var kebabToType = /* @__PURE__ */ new Map();
for (const t of [...ELEMENT_TYPE_NAMES, ...RELATIONSHIP_TYPE_NAMES]) {
  kebabToType.set(toKebab(t), t);
}
function relationshipLabel(type) {
  return labelFor(type);
}
function elementLabel(type) {
  return ELEMENT_TYPE_MAP[type].label;
}

// src/main/resources/archimate/model/data/viewpoints.js
var STRATEGY_ELEMENTS = [
  "Resource",
  "Capability",
  "ValueStream",
  "CourseOfAction"
];
var BUSINESS_ELEMENTS = [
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
  "Product"
];
var APPLICATION_ELEMENTS = [
  "ApplicationComponent",
  "ApplicationCollaboration",
  "ApplicationInterface",
  "ApplicationFunction",
  "ApplicationInteraction",
  "ApplicationProcess",
  "ApplicationEvent",
  "ApplicationService",
  "DataObject"
];
var TECHNOLOGY_ELEMENTS = [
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
  "Artifact"
];
var PHYSICAL_ELEMENTS = [
  "Equipment",
  "Facility",
  "DistributionNetwork",
  "Material"
];
var MOTIVATION_ELEMENTS = [
  "Stakeholder",
  "Driver",
  "Assessment",
  "Goal",
  "Outcome",
  "Principle",
  "Requirement",
  "Constraint",
  "Meaning",
  "Value"
];
var IMPLEMENTATION_MIGRATION_ELEMENTS = [
  "WorkPackage",
  "Deliverable",
  "ImplementationEvent",
  "Plateau",
  "Gap"
];
var VIEWPOINTS = [
  {
    id: "organization",
    name: "Organization",
    elementTypes: [
      "BusinessActor",
      "BusinessCollaboration",
      "BusinessInterface",
      "BusinessRole",
      "Location"
    ]
  },
  {
    id: "business_process_cooperation",
    name: "Business Process Cooperation",
    elementTypes: [
      ...APPLICATION_ELEMENTS,
      "BusinessActor",
      "BusinessCollaboration",
      "BusinessEvent",
      "BusinessFunction",
      "BusinessInteraction",
      "BusinessInterface",
      "BusinessObject",
      "BusinessProcess",
      "BusinessRole",
      "BusinessService",
      "Location",
      "Representation"
    ]
  },
  {
    id: "product",
    name: "Product",
    elementTypes: [
      ...APPLICATION_ELEMENTS,
      "Artifact",
      "BusinessActor",
      "BusinessCollaboration",
      "BusinessEvent",
      "BusinessFunction",
      "BusinessInteraction",
      "BusinessInterface",
      "BusinessObject",
      "BusinessProcess",
      "BusinessRole",
      "BusinessService",
      "Contract",
      "Material",
      "Product",
      "TechnologyService",
      "Value"
    ]
  },
  {
    id: "application_cooperation",
    name: "Application Cooperation",
    elementTypes: [...APPLICATION_ELEMENTS, "Location"]
  },
  {
    id: "application_structure",
    name: "Application Structure",
    elementTypes: [
      "ApplicationComponent",
      "ApplicationCollaboration",
      "ApplicationInterface",
      "DataObject"
    ]
  },
  {
    id: "application_usage",
    name: "Application Usage",
    elementTypes: [
      ...APPLICATION_ELEMENTS,
      "BusinessActor",
      "BusinessCollaboration",
      "BusinessEvent",
      "BusinessFunction",
      "BusinessInteraction",
      "BusinessObject",
      "BusinessProcess",
      "BusinessRole"
    ]
  },
  {
    id: "implementation_deployment",
    name: "Implementation and Deployment",
    elementTypes: [
      ...APPLICATION_ELEMENTS,
      "Artifact",
      "Path",
      "SystemSoftware",
      "TechnologyFunction",
      "TechnologyInteraction",
      "TechnologyInterface",
      "TechnologyProcess",
      "TechnologyService"
    ]
  },
  {
    id: "technology",
    name: "Technology",
    elementTypes: [...TECHNOLOGY_ELEMENTS, "Location"]
  },
  {
    id: "technology_usage",
    name: "Technology Usage",
    elementTypes: [
      "ApplicationComponent",
      "ApplicationCollaboration",
      "ApplicationEvent",
      "ApplicationFunction",
      "ApplicationInteraction",
      "ApplicationProcess",
      ...TECHNOLOGY_ELEMENTS
    ]
  },
  {
    id: "information_structure",
    name: "Information Structure",
    elementTypes: ["Artifact", "BusinessObject", "DataObject", "Meaning", "Representation"]
  },
  {
    id: "service_realization",
    name: "Service Realization",
    elementTypes: [
      ...APPLICATION_ELEMENTS,
      "BusinessActor",
      "BusinessCollaboration",
      "BusinessEvent",
      "BusinessFunction",
      "BusinessInteraction",
      "BusinessInterface",
      "BusinessObject",
      "BusinessProcess",
      "BusinessRole",
      "BusinessService",
      "Representation"
    ]
  },
  {
    id: "physical",
    name: "Physical",
    elementTypes: [
      ...PHYSICAL_ELEMENTS,
      "CommunicationNetwork",
      "Device",
      "Location",
      "Node",
      "Path"
    ]
  },
  {
    id: "stakeholder",
    name: "Stakeholder",
    elementTypes: ["Assessment", "Driver", "Goal", "Outcome", "Stakeholder"]
  },
  {
    id: "goal_realization",
    name: "Goal Realization",
    elementTypes: ["Constraint", "Goal", "Outcome", "Principle", "Requirement"]
  },
  {
    id: "requirements_realization",
    name: "Requirements Realization",
    elementTypes: [
      "Constraint",
      "Goal",
      "Meaning",
      "Outcome",
      "Principle",
      "Requirement",
      "Value",
      ...STRATEGY_ELEMENTS,
      ...BUSINESS_ELEMENTS,
      ...APPLICATION_ELEMENTS,
      ...TECHNOLOGY_ELEMENTS,
      "Location"
    ]
  },
  {
    id: "motivation",
    name: "Motivation",
    elementTypes: [...MOTIVATION_ELEMENTS]
  },
  {
    id: "strategy",
    name: "Strategy",
    elementTypes: [...STRATEGY_ELEMENTS, "Outcome"]
  },
  {
    id: "capability",
    name: "Capability Map",
    elementTypes: ["Capability", "Outcome", "Resource"]
  },
  {
    id: "value_stream",
    name: "Value Stream",
    elementTypes: ["Capability", "Outcome", "Stakeholder", "ValueStream"]
  },
  {
    id: "outcome_realization",
    name: "Outcome Realization",
    elementTypes: [
      "Capability",
      "Meaning",
      "Outcome",
      "Resource",
      "Value",
      "ValueStream",
      ...BUSINESS_ELEMENTS,
      ...APPLICATION_ELEMENTS,
      ...TECHNOLOGY_ELEMENTS,
      "Location"
    ]
  },
  {
    id: "resource",
    name: "Resource Map",
    elementTypes: ["Capability", "Resource", "WorkPackage"]
  },
  {
    id: "project",
    name: "Project",
    elementTypes: [
      "BusinessActor",
      "BusinessRole",
      "Deliverable",
      "Goal",
      "ImplementationEvent",
      "Outcome",
      "WorkPackage"
    ]
  },
  {
    id: "migration",
    name: "Migration",
    elementTypes: ["Gap", "Plateau"]
  },
  {
    id: "implementation_migration",
    name: "Implementation and Migration",
    elementTypes: [
      ...BUSINESS_ELEMENTS,
      ...APPLICATION_ELEMENTS,
      ...TECHNOLOGY_ELEMENTS,
      ...IMPLEMENTATION_MIGRATION_ELEMENTS,
      "Constraint",
      "Goal",
      "Location",
      "Requirement"
    ]
  },
  {
    id: "layered",
    name: "Layered",
    elementTypes: []
  }
];
var byId = new Map(VIEWPOINTS.map((vp) => [vp.id, vp]));
var ALWAYS_ALLOWED = /* @__PURE__ */ new Set(["Junction", "Grouping"]);
function isAllowedElementInViewpoint(viewpointId, type) {
  if (!viewpointId) return true;
  if (ALWAYS_ALLOWED.has(type)) return true;
  const vp = byId.get(viewpointId);
  if (!vp) return true;
  if (vp.elementTypes.length === 0) return true;
  return vp.elementTypes.includes(type);
}
function isAllowedRelationshipInViewpoint(_viewpointId, _type) {
  return true;
}

// src/main/resources/archimate/model/data/relations-matrix.js
var relationsMatrix = {
  ApplicationCollaboration: {
    ApplicationCollaboration: "cfgostv",
    ApplicationComponent: "fgortv",
    ApplicationEvent: "fiortv",
    ApplicationFunction: "fiortv",
    ApplicationInteraction: "fiortv",
    ApplicationInterface: "cfgortv",
    ApplicationProcess: "fiortv",
    ApplicationService: "fiortv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fortv",
    BusinessFunction: "fortv",
    BusinessInteraction: "fortv",
    BusinessInterface: "fortv",
    BusinessObject: "ao",
    BusinessProcess: "fortv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfginorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  ApplicationComponent: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "cfgorstv",
    ApplicationEvent: "fiortv",
    ApplicationFunction: "fiortv",
    ApplicationInteraction: "fiortv",
    ApplicationInterface: "cfgortv",
    ApplicationProcess: "fiortv",
    ApplicationService: "fiortv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fortv",
    BusinessFunction: "fortv",
    BusinessInteraction: "fortv",
    BusinessInterface: "fortv",
    BusinessObject: "ao",
    BusinessProcess: "fortv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfginorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  ApplicationEvent: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "cfgostv",
    ApplicationFunction: "fotv",
    ApplicationInteraction: "fotv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "fotv",
    ApplicationService: "fotv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fortv",
    BusinessFunction: "fotv",
    BusinessInteraction: "fotv",
    BusinessInterface: "fotv",
    BusinessObject: "ao",
    BusinessProcess: "fotv",
    BusinessRole: "fotv",
    BusinessService: "fotv",
    Capability: "o",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "o",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "o",
    WorkPackage: "o"
  },
  ApplicationFunction: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "cfgostv",
    ApplicationInteraction: "cfgotv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "cfgotv",
    ApplicationService: "fortv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fotv",
    BusinessFunction: "fortv",
    BusinessInteraction: "fortv",
    BusinessInterface: "fotv",
    BusinessObject: "ao",
    BusinessProcess: "fortv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  ApplicationInteraction: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "cfgotv",
    ApplicationInteraction: "cfgostv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "cfgotv",
    ApplicationService: "fortv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fotv",
    BusinessFunction: "fortv",
    BusinessInteraction: "fortv",
    BusinessInterface: "fotv",
    BusinessObject: "ao",
    BusinessProcess: "fortv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  ApplicationInterface: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "fotv",
    ApplicationInteraction: "fotv",
    ApplicationInterface: "cfgostv",
    ApplicationProcess: "fotv",
    ApplicationService: "fiotv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fotv",
    BusinessFunction: "fotv",
    BusinessInteraction: "fotv",
    BusinessInterface: "fortv",
    BusinessObject: "ao",
    BusinessProcess: "fotv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfginorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  ApplicationProcess: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "cfgotv",
    ApplicationInteraction: "cfgotv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "cfgostv",
    ApplicationService: "fortv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fotv",
    BusinessFunction: "fortv",
    BusinessInteraction: "fortv",
    BusinessInterface: "fotv",
    BusinessObject: "ao",
    BusinessProcess: "fortv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  ApplicationService: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "fotv",
    ApplicationInteraction: "fotv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "fotv",
    ApplicationService: "cfgostv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fotv",
    BusinessFunction: "fotv",
    BusinessInteraction: "fotv",
    BusinessInterface: "fotv",
    BusinessObject: "ao",
    BusinessProcess: "fotv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  Artifact: {
    ApplicationCollaboration: "or",
    ApplicationComponent: "or",
    ApplicationEvent: "or",
    ApplicationFunction: "or",
    ApplicationInteraction: "or",
    ApplicationInterface: "or",
    ApplicationProcess: "or",
    ApplicationService: "or",
    Artifact: "cgors",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "or",
    BusinessFunction: "or",
    BusinessInteraction: "or",
    BusinessInterface: "or",
    BusinessObject: "or",
    BusinessProcess: "or",
    BusinessRole: "o",
    BusinessService: "or",
    Capability: "or",
    CommunicationNetwork: "o",
    Constraint: "nor",
    Contract: "or",
    CourseOfAction: "or",
    DataObject: "or",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "nor",
    Grouping: "cgnors",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "nor",
    Path: "o",
    Plateau: "o",
    Principle: "nor",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "no",
    SystemSoftware: "or",
    TechnologyCollaboration: "o",
    TechnologyEvent: "or",
    TechnologyFunction: "or",
    TechnologyInteraction: "or",
    TechnologyInterface: "or",
    TechnologyProcess: "or",
    TechnologyService: "or",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  Assessment: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "cgnos",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "o",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "o",
    CommunicationNetwork: "o",
    Constraint: "no",
    Contract: "o",
    CourseOfAction: "o",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "no",
    Grouping: "cgnos",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "no",
    Path: "o",
    Plateau: "o",
    Principle: "no",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "no",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "o",
    WorkPackage: "o"
  },
  BusinessActor: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "fotv",
    ApplicationInteraction: "fotv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "fotv",
    ApplicationService: "fotv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "cfgostv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fiotv",
    BusinessFunction: "fiotv",
    BusinessInteraction: "fiotv",
    BusinessInterface: "cfgiotv",
    BusinessObject: "ao",
    BusinessProcess: "fiotv",
    BusinessRole: "fiotv",
    BusinessService: "fiortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfginorstv",
    ImplementationEvent: "io",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "ino",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "io"
  },
  BusinessCollaboration: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "fotv",
    ApplicationInteraction: "fotv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "fotv",
    ApplicationService: "fotv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fgotv",
    BusinessCollaboration: "cfgostv",
    BusinessEvent: "fiotv",
    BusinessFunction: "fiotv",
    BusinessInteraction: "fiotv",
    BusinessInterface: "cfgiotv",
    BusinessObject: "ao",
    BusinessProcess: "fiotv",
    BusinessRole: "fgiotv",
    BusinessService: "fiortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfginorstv",
    ImplementationEvent: "io",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "ino",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "io"
  },
  BusinessEvent: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "fotv",
    ApplicationInteraction: "fotv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "fotv",
    ApplicationService: "fotv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "cfgostv",
    BusinessFunction: "fotv",
    BusinessInteraction: "fotv",
    BusinessInterface: "fotv",
    BusinessObject: "ao",
    BusinessProcess: "fotv",
    BusinessRole: "fotv",
    BusinessService: "fotv",
    Capability: "o",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "o",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "o",
    WorkPackage: "o"
  },
  BusinessFunction: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "fotv",
    ApplicationInteraction: "fotv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "fotv",
    ApplicationService: "fotv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fotv",
    BusinessFunction: "cfgostv",
    BusinessInteraction: "cfgotv",
    BusinessInterface: "fotv",
    BusinessObject: "ao",
    BusinessProcess: "cfgotv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  BusinessInteraction: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "fotv",
    ApplicationInteraction: "fotv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "fotv",
    ApplicationService: "fotv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fotv",
    BusinessFunction: "cfgotv",
    BusinessInteraction: "cfgostv",
    BusinessInterface: "fotv",
    BusinessObject: "ao",
    BusinessProcess: "cfgotv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  BusinessInterface: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "fotv",
    ApplicationInteraction: "fotv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "fotv",
    ApplicationService: "fotv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fotv",
    BusinessFunction: "fotv",
    BusinessInteraction: "fotv",
    BusinessInterface: "cfgostv",
    BusinessObject: "ao",
    BusinessProcess: "fotv",
    BusinessRole: "fotv",
    BusinessService: "fiotv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfginorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  BusinessObject: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "cgos",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "or",
    CommunicationNetwork: "o",
    Constraint: "nor",
    Contract: "cgos",
    CourseOfAction: "or",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "nor",
    Grouping: "cgnors",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "nor",
    Path: "o",
    Plateau: "o",
    Principle: "nor",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  BusinessProcess: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "fotv",
    ApplicationInteraction: "fotv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "fotv",
    ApplicationService: "fotv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fotv",
    BusinessFunction: "cfgotv",
    BusinessInteraction: "cfgotv",
    BusinessInterface: "fotv",
    BusinessObject: "ao",
    BusinessProcess: "cfgostv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  BusinessRole: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "fotv",
    ApplicationInteraction: "fotv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "fotv",
    ApplicationService: "fotv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fiotv",
    BusinessFunction: "fiotv",
    BusinessInteraction: "fiotv",
    BusinessInterface: "cfgotv",
    BusinessObject: "ao",
    BusinessProcess: "fiotv",
    BusinessRole: "cfgostv",
    BusinessService: "fiortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfginorstv",
    ImplementationEvent: "io",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "ino",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "io"
  },
  BusinessService: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "fotv",
    ApplicationInteraction: "fotv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "fotv",
    ApplicationService: "fotv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fotv",
    BusinessFunction: "fotv",
    BusinessInteraction: "fotv",
    BusinessInterface: "fotv",
    BusinessObject: "ao",
    BusinessProcess: "fotv",
    BusinessRole: "fotv",
    BusinessService: "cfgostv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  Capability: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "o",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "cfgostv",
    CommunicationNetwork: "o",
    Constraint: "nor",
    Contract: "o",
    CourseOfAction: "fortv",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "nor",
    Grouping: "cfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "nor",
    Path: "o",
    Plateau: "o",
    Principle: "nor",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "nor",
    Resource: "fotv",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "fotv",
    WorkPackage: "o"
  },
  CommunicationNetwork: {
    ApplicationCollaboration: "fortv",
    ApplicationComponent: "fortv",
    ApplicationEvent: "fortv",
    ApplicationFunction: "fortv",
    ApplicationInteraction: "fortv",
    ApplicationInterface: "fortv",
    ApplicationProcess: "fortv",
    ApplicationService: "fortv",
    Artifact: "aio",
    Assessment: "no",
    BusinessActor: "fortv",
    BusinessCollaboration: "fortv",
    BusinessEvent: "fortv",
    BusinessFunction: "fortv",
    BusinessInteraction: "fortv",
    BusinessInterface: "fortv",
    BusinessObject: "ao",
    BusinessProcess: "fortv",
    BusinessRole: "fortv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "cfgostv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fgortv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fortv",
    Facility: "fortv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfginorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fortv",
    Outcome: "nor",
    Path: "fortv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "nor",
    SystemSoftware: "fgiortv",
    TechnologyCollaboration: "fortv",
    TechnologyEvent: "fiortv",
    TechnologyFunction: "fiortv",
    TechnologyInteraction: "fiortv",
    TechnologyInterface: "fgiortv",
    TechnologyProcess: "fiortv",
    TechnologyService: "fiortv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  Constraint: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "o",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "o",
    CommunicationNetwork: "o",
    Constraint: "cgnos",
    Contract: "o",
    CourseOfAction: "o",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "nor",
    Grouping: "cgnors",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "nor",
    Path: "o",
    Plateau: "o",
    Principle: "nor",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "cgnos",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "o",
    WorkPackage: "o"
  },
  Contract: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "cgos",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "or",
    CommunicationNetwork: "o",
    Constraint: "nor",
    Contract: "cgos",
    CourseOfAction: "or",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "nor",
    Grouping: "cgnors",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "nor",
    Path: "o",
    Plateau: "o",
    Principle: "nor",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  CourseOfAction: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "o",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "fotv",
    CommunicationNetwork: "o",
    Constraint: "nor",
    Contract: "o",
    CourseOfAction: "cfgostv",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "nor",
    Grouping: "cfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "nor",
    Path: "o",
    Plateau: "o",
    Principle: "nor",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "nor",
    Resource: "fotv",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "fotv",
    WorkPackage: "o"
  },
  DataObject: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "or",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "or",
    CommunicationNetwork: "o",
    Constraint: "nor",
    Contract: "or",
    CourseOfAction: "or",
    DataObject: "cgos",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "nor",
    Grouping: "cgnors",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "nor",
    Path: "o",
    Plateau: "o",
    Principle: "nor",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  Deliverable: {
    ApplicationCollaboration: "or",
    ApplicationComponent: "or",
    ApplicationEvent: "or",
    ApplicationFunction: "or",
    ApplicationInteraction: "or",
    ApplicationInterface: "or",
    ApplicationProcess: "or",
    ApplicationService: "or",
    Artifact: "or",
    Assessment: "no",
    BusinessActor: "or",
    BusinessCollaboration: "or",
    BusinessEvent: "or",
    BusinessFunction: "or",
    BusinessInteraction: "or",
    BusinessInterface: "or",
    BusinessObject: "or",
    BusinessProcess: "or",
    BusinessRole: "or",
    BusinessService: "or",
    Capability: "or",
    CommunicationNetwork: "or",
    Constraint: "nor",
    Contract: "or",
    CourseOfAction: "or",
    DataObject: "or",
    Deliverable: "cgos",
    Device: "or",
    DistributionNetwork: "or",
    Driver: "no",
    Equipment: "or",
    Facility: "or",
    Gap: "o",
    Goal: "nor",
    Grouping: "cgnors",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "or",
    Material: "or",
    Meaning: "no",
    Node: "or",
    Outcome: "nor",
    Path: "or",
    Plateau: "or",
    Principle: "nor",
    Product: "or",
    Relationship: "o",
    Representation: "or",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "nor",
    SystemSoftware: "or",
    TechnologyCollaboration: "or",
    TechnologyEvent: "or",
    TechnologyFunction: "or",
    TechnologyInteraction: "or",
    TechnologyInterface: "or",
    TechnologyProcess: "or",
    TechnologyService: "or",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  Device: {
    ApplicationCollaboration: "fortv",
    ApplicationComponent: "fortv",
    ApplicationEvent: "fortv",
    ApplicationFunction: "fortv",
    ApplicationInteraction: "fortv",
    ApplicationInterface: "fortv",
    ApplicationProcess: "fortv",
    ApplicationService: "fortv",
    Artifact: "aio",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fortv",
    BusinessFunction: "fortv",
    BusinessInteraction: "fortv",
    BusinessInterface: "fortv",
    BusinessObject: "ao",
    BusinessProcess: "fortv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "cfgostv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfginorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "no",
    SystemSoftware: "cfgiortv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fiortv",
    TechnologyFunction: "fiortv",
    TechnologyInteraction: "fiortv",
    TechnologyInterface: "cfgiortv",
    TechnologyProcess: "fiortv",
    TechnologyService: "fiortv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  DistributionNetwork: {
    ApplicationCollaboration: "fortv",
    ApplicationComponent: "fortv",
    ApplicationEvent: "fortv",
    ApplicationFunction: "fortv",
    ApplicationInteraction: "fortv",
    ApplicationInterface: "fortv",
    ApplicationProcess: "fortv",
    ApplicationService: "fortv",
    Artifact: "aio",
    Assessment: "no",
    BusinessActor: "fiortv",
    BusinessCollaboration: "fiortv",
    BusinessEvent: "fiortv",
    BusinessFunction: "fiortv",
    BusinessInteraction: "fiortv",
    BusinessInterface: "fiortv",
    BusinessObject: "ao",
    BusinessProcess: "fiortv",
    BusinessRole: "fiortv",
    BusinessService: "fiortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fgiortv",
    DistributionNetwork: "cfgostv",
    Driver: "no",
    Equipment: "fgiortv",
    Facility: "fgiortv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfginorstv",
    ImplementationEvent: "io",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "aio",
    Meaning: "no",
    Node: "fgiortv",
    Outcome: "nor",
    Path: "fortv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "inor",
    SystemSoftware: "fgiortv",
    TechnologyCollaboration: "fortv",
    TechnologyEvent: "fiortv",
    TechnologyFunction: "fiortv",
    TechnologyInteraction: "fiortv",
    TechnologyInterface: "fgiortv",
    TechnologyProcess: "fiortv",
    TechnologyService: "fiortv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "io"
  },
  Driver: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "o",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "o",
    CommunicationNetwork: "o",
    Constraint: "no",
    Contract: "o",
    CourseOfAction: "o",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "cgnos",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "no",
    Grouping: "cgnos",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "no",
    Path: "o",
    Plateau: "o",
    Principle: "no",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "no",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "o",
    WorkPackage: "o"
  },
  Equipment: {
    ApplicationCollaboration: "fortv",
    ApplicationComponent: "fortv",
    ApplicationEvent: "fortv",
    ApplicationFunction: "fortv",
    ApplicationInteraction: "fortv",
    ApplicationInterface: "fortv",
    ApplicationProcess: "fortv",
    ApplicationService: "fortv",
    Artifact: "aio",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fortv",
    BusinessFunction: "fortv",
    BusinessInteraction: "fortv",
    BusinessInterface: "fortv",
    BusinessObject: "ao",
    BusinessProcess: "fortv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "cfgortv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "cfgorstv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfginorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "aio",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "no",
    SystemSoftware: "cfgiortv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fiortv",
    TechnologyFunction: "fiortv",
    TechnologyInteraction: "fiortv",
    TechnologyInterface: "cfgiortv",
    TechnologyProcess: "fiortv",
    TechnologyService: "fiortv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  Facility: {
    ApplicationCollaboration: "fortv",
    ApplicationComponent: "fortv",
    ApplicationEvent: "fortv",
    ApplicationFunction: "fortv",
    ApplicationInteraction: "fortv",
    ApplicationInterface: "fortv",
    ApplicationProcess: "fortv",
    ApplicationService: "fortv",
    Artifact: "aio",
    Assessment: "no",
    BusinessActor: "fiotv",
    BusinessCollaboration: "fiotv",
    BusinessEvent: "fiortv",
    BusinessFunction: "fiortv",
    BusinessInteraction: "fiortv",
    BusinessInterface: "fiortv",
    BusinessObject: "ao",
    BusinessProcess: "fiortv",
    BusinessRole: "fiotv",
    BusinessService: "fiortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "cfgiortv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "cfgiortv",
    Facility: "cfgiostv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfginorstv",
    ImplementationEvent: "io",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "aio",
    Meaning: "no",
    Node: "cfgiotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "ino",
    SystemSoftware: "cfgiortv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fiortv",
    TechnologyFunction: "fiortv",
    TechnologyInteraction: "fiortv",
    TechnologyInterface: "cfgiortv",
    TechnologyProcess: "fiortv",
    TechnologyService: "fiortv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "io"
  },
  Gap: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "o",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "o",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "o",
    CommunicationNetwork: "o",
    Constraint: "o",
    Contract: "o",
    CourseOfAction: "o",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "o",
    Equipment: "o",
    Facility: "o",
    Gap: "cgos",
    Goal: "o",
    Grouping: "cgos",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "o",
    Node: "o",
    Outcome: "o",
    Path: "o",
    Plateau: "o",
    Principle: "o",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "o",
    Resource: "o",
    Stakeholder: "o",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "o",
    ValueStream: "o",
    WorkPackage: "o"
  },
  Goal: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "o",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "o",
    CommunicationNetwork: "o",
    Constraint: "no",
    Contract: "o",
    CourseOfAction: "o",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "cgnos",
    Grouping: "cgnos",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "no",
    Path: "o",
    Plateau: "o",
    Principle: "no",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "no",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "o",
    WorkPackage: "o"
  },
  Grouping: {
    ApplicationCollaboration: "cfgorstv",
    ApplicationComponent: "cfgorstv",
    ApplicationEvent: "cfgiorstv",
    ApplicationFunction: "cfgiorstv",
    ApplicationInteraction: "cfgiorstv",
    ApplicationInterface: "cfgorstv",
    ApplicationProcess: "cfgiorstv",
    ApplicationService: "cfgiorstv",
    Artifact: "acgiors",
    Assessment: "cgnos",
    BusinessActor: "cfgiorstv",
    BusinessCollaboration: "cfgiorstv",
    BusinessEvent: "cfgiorstv",
    BusinessFunction: "cfgiorstv",
    BusinessInteraction: "cfgiorstv",
    BusinessInterface: "cfgiorstv",
    BusinessObject: "acgors",
    BusinessProcess: "cfgiorstv",
    BusinessRole: "cfgiorstv",
    BusinessService: "cfgiorstv",
    Capability: "cfgiorstv",
    CommunicationNetwork: "cfgorstv",
    Constraint: "cgnors",
    Contract: "acgors",
    CourseOfAction: "cfgorstv",
    DataObject: "acgors",
    Deliverable: "acgors",
    Device: "cfgiorstv",
    DistributionNetwork: "cfgorstv",
    Driver: "cgnos",
    Equipment: "cfgiorstv",
    Facility: "cfgiorstv",
    Gap: "cgos",
    Goal: "cgnors",
    Grouping: "acfginorstv",
    ImplementationEvent: "cfgiost",
    Junction: "acfginorstv",
    Location: "cfgorstv",
    Material: "acgiors",
    Meaning: "cgnos",
    Node: "cfgiorstv",
    Outcome: "cgnors",
    Path: "cfgorstv",
    Plateau: "cfgorst",
    Principle: "cgnors",
    Product: "cfgorstv",
    Relationship: "cgo",
    Representation: "acgors",
    Requirement: "cgnors",
    Resource: "cfgorstv",
    Stakeholder: "cginors",
    SystemSoftware: "cfgiorstv",
    TechnologyCollaboration: "cfgorstv",
    TechnologyEvent: "cfgiorstv",
    TechnologyFunction: "cfgiorstv",
    TechnologyInteraction: "cfgiorstv",
    TechnologyInterface: "cfgiorstv",
    TechnologyProcess: "cfgiorstv",
    TechnologyService: "cfgiorstv",
    Value: "cgnos",
    ValueStream: "cfgiorstv",
    WorkPackage: "cfgiost"
  },
  ImplementationEvent: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "o",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "o",
    CommunicationNetwork: "o",
    Constraint: "no",
    Contract: "o",
    CourseOfAction: "o",
    DataObject: "o",
    Deliverable: "ao",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "no",
    Grouping: "acfgnost",
    ImplementationEvent: "cfgost",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "no",
    Path: "o",
    Plateau: "fot",
    Principle: "no",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "no",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "o",
    WorkPackage: "fot"
  },
  Junction: {
    ApplicationCollaboration: "fortv",
    ApplicationComponent: "fortv",
    ApplicationEvent: "fiortv",
    ApplicationFunction: "fiortv",
    ApplicationInteraction: "fiortv",
    ApplicationInterface: "fortv",
    ApplicationProcess: "fiortv",
    ApplicationService: "fiortv",
    Artifact: "aior",
    Assessment: "no",
    BusinessActor: "fiortv",
    BusinessCollaboration: "fiortv",
    BusinessEvent: "fiortv",
    BusinessFunction: "fiortv",
    BusinessInteraction: "fiortv",
    BusinessInterface: "fiortv",
    BusinessObject: "aor",
    BusinessProcess: "fiortv",
    BusinessRole: "fiortv",
    BusinessService: "fiortv",
    Capability: "fiortv",
    CommunicationNetwork: "fortv",
    Constraint: "nor",
    Contract: "aor",
    CourseOfAction: "fortv",
    DataObject: "aor",
    Deliverable: "aor",
    Device: "fiortv",
    DistributionNetwork: "fortv",
    Driver: "no",
    Equipment: "fiortv",
    Facility: "fiortv",
    Gap: "o",
    Goal: "nor",
    Grouping: "afinortv",
    ImplementationEvent: "fiot",
    Junction: "acfginorstv",
    Location: "fortv",
    Material: "aior",
    Meaning: "no",
    Node: "fiortv",
    Outcome: "nor",
    Path: "fortv",
    Plateau: "fort",
    Principle: "nor",
    Product: "fortv",
    Relationship: "",
    Representation: "aor",
    Requirement: "nor",
    Resource: "fortv",
    Stakeholder: "inor",
    SystemSoftware: "fiortv",
    TechnologyCollaboration: "fortv",
    TechnologyEvent: "fiortv",
    TechnologyFunction: "fiortv",
    TechnologyInteraction: "fiortv",
    TechnologyInterface: "fiortv",
    TechnologyProcess: "fiortv",
    TechnologyService: "fiortv",
    Value: "no",
    ValueStream: "fiortv",
    WorkPackage: "fiot"
  },
  Location: {
    ApplicationCollaboration: "cfgortv",
    ApplicationComponent: "cfgortv",
    ApplicationEvent: "cfgiortv",
    ApplicationFunction: "cfgiortv",
    ApplicationInteraction: "cfgiortv",
    ApplicationInterface: "cfgortv",
    ApplicationProcess: "cfgiortv",
    ApplicationService: "cfgiortv",
    Artifact: "acgio",
    Assessment: "cgno",
    BusinessActor: "cfgiortv",
    BusinessCollaboration: "cfgiortv",
    BusinessEvent: "cfgiortv",
    BusinessFunction: "cfgiortv",
    BusinessInteraction: "cfgiortv",
    BusinessInterface: "cfgiortv",
    BusinessObject: "acgo",
    BusinessProcess: "cfgiortv",
    BusinessRole: "cfgiortv",
    BusinessService: "cfgiortv",
    Capability: "cgor",
    CommunicationNetwork: "cfgotv",
    Constraint: "cgnor",
    Contract: "acgo",
    CourseOfAction: "cgor",
    DataObject: "acgo",
    Deliverable: "cgo",
    Device: "cfgiortv",
    DistributionNetwork: "cfgotv",
    Driver: "cgno",
    Equipment: "cfgiortv",
    Facility: "cfgiortv",
    Gap: "cgo",
    Goal: "cgnor",
    Grouping: "acfginorstv",
    ImplementationEvent: "cgio",
    Junction: "acfginorstv",
    Location: "cfgostv",
    Material: "acgio",
    Meaning: "cgno",
    Node: "cfgiortv",
    Outcome: "cgnor",
    Path: "cfgortv",
    Plateau: "cgo",
    Principle: "cgnor",
    Product: "cfgotv",
    Relationship: "cgo",
    Representation: "acgo",
    Requirement: "cgnor",
    Resource: "cgor",
    Stakeholder: "cginor",
    SystemSoftware: "cfgiortv",
    TechnologyCollaboration: "cfgortv",
    TechnologyEvent: "cfgiortv",
    TechnologyFunction: "cfgiortv",
    TechnologyInteraction: "cfgiortv",
    TechnologyInterface: "cfgiortv",
    TechnologyProcess: "cfgiortv",
    TechnologyService: "cfgiortv",
    Value: "cgno",
    ValueStream: "cgor",
    WorkPackage: "cgio"
  },
  Material: {
    ApplicationCollaboration: "or",
    ApplicationComponent: "or",
    ApplicationEvent: "or",
    ApplicationFunction: "or",
    ApplicationInteraction: "or",
    ApplicationInterface: "or",
    ApplicationProcess: "or",
    ApplicationService: "or",
    Artifact: "or",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "or",
    BusinessFunction: "or",
    BusinessInteraction: "or",
    BusinessInterface: "or",
    BusinessObject: "or",
    BusinessProcess: "or",
    BusinessRole: "o",
    BusinessService: "or",
    Capability: "or",
    CommunicationNetwork: "o",
    Constraint: "nor",
    Contract: "or",
    CourseOfAction: "or",
    DataObject: "or",
    Deliverable: "o",
    Device: "or",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "or",
    Facility: "o",
    Gap: "o",
    Goal: "nor",
    Grouping: "cgnors",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "cgors",
    Meaning: "no",
    Node: "o",
    Outcome: "nor",
    Path: "o",
    Plateau: "o",
    Principle: "nor",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "no",
    SystemSoftware: "or",
    TechnologyCollaboration: "o",
    TechnologyEvent: "or",
    TechnologyFunction: "or",
    TechnologyInteraction: "or",
    TechnologyInterface: "or",
    TechnologyProcess: "or",
    TechnologyService: "or",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  Meaning: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "o",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "o",
    CommunicationNetwork: "o",
    Constraint: "no",
    Contract: "o",
    CourseOfAction: "o",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "no",
    Grouping: "cgnos",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "cgnos",
    Node: "o",
    Outcome: "no",
    Path: "o",
    Plateau: "o",
    Principle: "no",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "no",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "o",
    WorkPackage: "o"
  },
  Node: {
    ApplicationCollaboration: "fortv",
    ApplicationComponent: "fortv",
    ApplicationEvent: "fortv",
    ApplicationFunction: "fortv",
    ApplicationInteraction: "fortv",
    ApplicationInterface: "fortv",
    ApplicationProcess: "fortv",
    ApplicationService: "fortv",
    Artifact: "aio",
    Assessment: "no",
    BusinessActor: "fiotv",
    BusinessCollaboration: "fiotv",
    BusinessEvent: "fiortv",
    BusinessFunction: "fiortv",
    BusinessInteraction: "fiortv",
    BusinessInterface: "fiortv",
    BusinessObject: "ao",
    BusinessProcess: "fiortv",
    BusinessRole: "fiotv",
    BusinessService: "fiortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "cfgiortv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "cfgiortv",
    Facility: "cfgiotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfginorstv",
    ImplementationEvent: "io",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "aio",
    Meaning: "no",
    Node: "cfgiostv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "ino",
    SystemSoftware: "cfgiortv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fiortv",
    TechnologyFunction: "fiortv",
    TechnologyInteraction: "fiortv",
    TechnologyInterface: "cfgiortv",
    TechnologyProcess: "fiortv",
    TechnologyService: "fiortv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "io"
  },
  Outcome: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "o",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "o",
    CommunicationNetwork: "o",
    Constraint: "no",
    Contract: "o",
    CourseOfAction: "o",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "nor",
    Grouping: "cgnors",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "cgnos",
    Path: "o",
    Plateau: "o",
    Principle: "no",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "no",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "o",
    WorkPackage: "o"
  },
  Path: {
    ApplicationCollaboration: "fortv",
    ApplicationComponent: "fortv",
    ApplicationEvent: "fortv",
    ApplicationFunction: "fortv",
    ApplicationInteraction: "fortv",
    ApplicationInterface: "fortv",
    ApplicationProcess: "fortv",
    ApplicationService: "fortv",
    Artifact: "aio",
    Assessment: "no",
    BusinessActor: "fiotv",
    BusinessCollaboration: "fiotv",
    BusinessEvent: "fiortv",
    BusinessFunction: "fiortv",
    BusinessInteraction: "fiortv",
    BusinessInterface: "fiortv",
    BusinessObject: "ao",
    BusinessProcess: "fiortv",
    BusinessRole: "fiotv",
    BusinessService: "fiortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fgiortv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fgiortv",
    Facility: "fgiotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfginorstv",
    ImplementationEvent: "io",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "aio",
    Meaning: "no",
    Node: "fgiotv",
    Outcome: "nor",
    Path: "cfgostv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "ino",
    SystemSoftware: "fgiortv",
    TechnologyCollaboration: "fgotv",
    TechnologyEvent: "fiortv",
    TechnologyFunction: "fiortv",
    TechnologyInteraction: "fiortv",
    TechnologyInterface: "fgiortv",
    TechnologyProcess: "fiortv",
    TechnologyService: "fiortv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "io"
  },
  Plateau: {
    ApplicationCollaboration: "cgor",
    ApplicationComponent: "cgor",
    ApplicationEvent: "cgor",
    ApplicationFunction: "cgor",
    ApplicationInteraction: "cgor",
    ApplicationInterface: "cgor",
    ApplicationProcess: "cgor",
    ApplicationService: "cgor",
    Artifact: "cgor",
    Assessment: "no",
    BusinessActor: "cgor",
    BusinessCollaboration: "cgor",
    BusinessEvent: "cgor",
    BusinessFunction: "cgor",
    BusinessInteraction: "cgor",
    BusinessInterface: "cgor",
    BusinessObject: "cgor",
    BusinessProcess: "cgor",
    BusinessRole: "cgor",
    BusinessService: "cgor",
    Capability: "cgor",
    CommunicationNetwork: "cgor",
    Constraint: "cgnor",
    Contract: "cgor",
    CourseOfAction: "cgor",
    DataObject: "cgor",
    Deliverable: "ao",
    Device: "cgor",
    DistributionNetwork: "cgor",
    Driver: "no",
    Equipment: "cgor",
    Facility: "cgor",
    Gap: "o",
    Goal: "cgnor",
    Grouping: "acfginorst",
    ImplementationEvent: "fot",
    Junction: "acfginorstv",
    Location: "cgor",
    Material: "cgor",
    Meaning: "no",
    Node: "cgor",
    Outcome: "cgnor",
    Path: "cgor",
    Plateau: "cfgost",
    Principle: "nor",
    Product: "cgor",
    Relationship: "cgo",
    Representation: "cgor",
    Requirement: "cgnor",
    Resource: "cgor",
    Stakeholder: "inor",
    SystemSoftware: "cgor",
    TechnologyCollaboration: "cgor",
    TechnologyEvent: "cgor",
    TechnologyFunction: "cgor",
    TechnologyInteraction: "cgor",
    TechnologyInterface: "cgor",
    TechnologyProcess: "cgor",
    TechnologyService: "cgor",
    Value: "no",
    ValueStream: "cgor",
    WorkPackage: "fot"
  },
  Principle: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "o",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "o",
    CommunicationNetwork: "o",
    Constraint: "no",
    Contract: "o",
    CourseOfAction: "o",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "nor",
    Grouping: "cgnors",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "nor",
    Path: "o",
    Plateau: "o",
    Principle: "cgnos",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "no",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "o",
    WorkPackage: "o"
  },
  Product: {
    ApplicationCollaboration: "fortv",
    ApplicationComponent: "fortv",
    ApplicationEvent: "fortv",
    ApplicationFunction: "fortv",
    ApplicationInteraction: "fortv",
    ApplicationInterface: "fortv",
    ApplicationProcess: "fortv",
    ApplicationService: "cfgortv",
    Artifact: "acgo",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fortv",
    BusinessFunction: "fortv",
    BusinessInteraction: "fortv",
    BusinessInterface: "fortv",
    BusinessObject: "acgo",
    BusinessProcess: "fortv",
    BusinessRole: "fotv",
    BusinessService: "cfgortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "acgo",
    CourseOfAction: "or",
    DataObject: "acgo",
    Deliverable: "o",
    Device: "fortv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fortv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "acgo",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "cfgostv",
    Relationship: "o",
    Representation: "acgo",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "no",
    SystemSoftware: "fortv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fortv",
    TechnologyFunction: "fortv",
    TechnologyInteraction: "fortv",
    TechnologyInterface: "fortv",
    TechnologyProcess: "fortv",
    TechnologyService: "cfgortv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  Relationship: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "o",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "o",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "o",
    CommunicationNetwork: "o",
    Constraint: "o",
    Contract: "o",
    CourseOfAction: "o",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "o",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "o",
    Grouping: "o",
    ImplementationEvent: "o",
    Junction: "",
    Location: "o",
    Material: "o",
    Meaning: "o",
    Node: "o",
    Outcome: "o",
    Path: "o",
    Plateau: "o",
    Principle: "o",
    Product: "o",
    Relationship: "",
    Representation: "o",
    Requirement: "o",
    Resource: "o",
    Stakeholder: "o",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "o",
    ValueStream: "o",
    WorkPackage: "o"
  },
  Representation: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "or",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "or",
    CommunicationNetwork: "o",
    Constraint: "nor",
    Contract: "or",
    CourseOfAction: "or",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "nor",
    Grouping: "cgnors",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "nor",
    Path: "o",
    Plateau: "o",
    Principle: "nor",
    Product: "o",
    Relationship: "o",
    Representation: "cgos",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  Requirement: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "o",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "o",
    CommunicationNetwork: "o",
    Constraint: "cgnos",
    Contract: "o",
    CourseOfAction: "o",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "nor",
    Grouping: "cgnors",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "nor",
    Path: "o",
    Plateau: "o",
    Principle: "nor",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "cgnos",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "o",
    WorkPackage: "o"
  },
  Resource: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "o",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "fiotv",
    CommunicationNetwork: "o",
    Constraint: "nor",
    Contract: "o",
    CourseOfAction: "fortv",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "nor",
    Grouping: "cfginorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "nor",
    Path: "o",
    Plateau: "o",
    Principle: "nor",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "nor",
    Resource: "cfgostv",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "fiotv",
    WorkPackage: "o"
  },
  Stakeholder: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "o",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "o",
    CommunicationNetwork: "o",
    Constraint: "no",
    Contract: "o",
    CourseOfAction: "o",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "no",
    Grouping: "cgnos",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "no",
    Path: "o",
    Plateau: "o",
    Principle: "no",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "no",
    Resource: "o",
    Stakeholder: "cgnos",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "o",
    WorkPackage: "o"
  },
  SystemSoftware: {
    ApplicationCollaboration: "fortv",
    ApplicationComponent: "fortv",
    ApplicationEvent: "fortv",
    ApplicationFunction: "fortv",
    ApplicationInteraction: "fortv",
    ApplicationInterface: "fortv",
    ApplicationProcess: "fortv",
    ApplicationService: "fortv",
    Artifact: "aio",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fortv",
    BusinessFunction: "fortv",
    BusinessInteraction: "fortv",
    BusinessInterface: "fortv",
    BusinessObject: "ao",
    BusinessProcess: "fortv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfginorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "no",
    SystemSoftware: "cfgiorstv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fiortv",
    TechnologyFunction: "fiortv",
    TechnologyInteraction: "fiortv",
    TechnologyInterface: "cfgiortv",
    TechnologyProcess: "fiortv",
    TechnologyService: "fiortv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  TechnologyCollaboration: {
    ApplicationCollaboration: "fortv",
    ApplicationComponent: "fortv",
    ApplicationEvent: "fortv",
    ApplicationFunction: "fortv",
    ApplicationInteraction: "fortv",
    ApplicationInterface: "fortv",
    ApplicationProcess: "fortv",
    ApplicationService: "fortv",
    Artifact: "aio",
    Assessment: "no",
    BusinessActor: "fiotv",
    BusinessCollaboration: "fiotv",
    BusinessEvent: "fiortv",
    BusinessFunction: "fiortv",
    BusinessInteraction: "fiortv",
    BusinessInterface: "fiortv",
    BusinessObject: "ao",
    BusinessProcess: "fiortv",
    BusinessRole: "fiotv",
    BusinessService: "fiortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fgiortv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fgiortv",
    Facility: "fgiotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfginorstv",
    ImplementationEvent: "io",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "aio",
    Meaning: "no",
    Node: "fgiotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "ino",
    SystemSoftware: "fgiortv",
    TechnologyCollaboration: "cfgostv",
    TechnologyEvent: "fiortv",
    TechnologyFunction: "fiortv",
    TechnologyInteraction: "fiortv",
    TechnologyInterface: "cfgiortv",
    TechnologyProcess: "fiortv",
    TechnologyService: "fiortv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "io"
  },
  TechnologyEvent: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fortv",
    ApplicationFunction: "fotv",
    ApplicationInteraction: "fotv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "fotv",
    ApplicationService: "fotv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fortv",
    BusinessFunction: "fotv",
    BusinessInteraction: "fotv",
    BusinessInterface: "fotv",
    BusinessObject: "ao",
    BusinessProcess: "fotv",
    BusinessRole: "fotv",
    BusinessService: "fotv",
    Capability: "o",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "o",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "cfgostv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "fotv",
    Value: "no",
    ValueStream: "o",
    WorkPackage: "o"
  },
  TechnologyFunction: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "fortv",
    ApplicationInteraction: "fortv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "fortv",
    ApplicationService: "fortv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fotv",
    BusinessFunction: "fortv",
    BusinessInteraction: "fortv",
    BusinessInterface: "fotv",
    BusinessObject: "ao",
    BusinessProcess: "fortv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "cfgostv",
    TechnologyInteraction: "cfgotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "cfgotv",
    TechnologyService: "fortv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  TechnologyInteraction: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "fortv",
    ApplicationInteraction: "fortv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "fortv",
    ApplicationService: "fortv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fotv",
    BusinessFunction: "fortv",
    BusinessInteraction: "fortv",
    BusinessInterface: "fotv",
    BusinessObject: "ao",
    BusinessProcess: "fortv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "cfgotv",
    TechnologyInteraction: "cfgostv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "cfgotv",
    TechnologyService: "fortv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  TechnologyInterface: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "fotv",
    ApplicationInteraction: "fotv",
    ApplicationInterface: "fortv",
    ApplicationProcess: "fotv",
    ApplicationService: "fortv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fotv",
    BusinessFunction: "fotv",
    BusinessInteraction: "fotv",
    BusinessInterface: "fortv",
    BusinessObject: "ao",
    BusinessProcess: "fotv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfginorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "cfgostv",
    TechnologyProcess: "fotv",
    TechnologyService: "fiotv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  TechnologyProcess: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "fortv",
    ApplicationInteraction: "fortv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "fortv",
    ApplicationService: "fortv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fotv",
    BusinessFunction: "fortv",
    BusinessInteraction: "fortv",
    BusinessInterface: "fotv",
    BusinessObject: "ao",
    BusinessProcess: "fortv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "cfgotv",
    TechnologyInteraction: "cfgotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "cfgostv",
    TechnologyService: "fortv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  TechnologyService: {
    ApplicationCollaboration: "fotv",
    ApplicationComponent: "fotv",
    ApplicationEvent: "fotv",
    ApplicationFunction: "fotv",
    ApplicationInteraction: "fotv",
    ApplicationInterface: "fotv",
    ApplicationProcess: "fotv",
    ApplicationService: "fortv",
    Artifact: "ao",
    Assessment: "no",
    BusinessActor: "fotv",
    BusinessCollaboration: "fotv",
    BusinessEvent: "fotv",
    BusinessFunction: "fotv",
    BusinessInteraction: "fotv",
    BusinessInterface: "fotv",
    BusinessObject: "ao",
    BusinessProcess: "fotv",
    BusinessRole: "fotv",
    BusinessService: "fortv",
    Capability: "or",
    CommunicationNetwork: "fotv",
    Constraint: "nor",
    Contract: "ao",
    CourseOfAction: "or",
    DataObject: "ao",
    Deliverable: "o",
    Device: "fotv",
    DistributionNetwork: "fotv",
    Driver: "no",
    Equipment: "fotv",
    Facility: "fotv",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "fotv",
    Material: "ao",
    Meaning: "no",
    Node: "fotv",
    Outcome: "nor",
    Path: "fotv",
    Plateau: "o",
    Principle: "nor",
    Product: "fotv",
    Relationship: "o",
    Representation: "ao",
    Requirement: "nor",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "fotv",
    TechnologyCollaboration: "fotv",
    TechnologyEvent: "fotv",
    TechnologyFunction: "fotv",
    TechnologyInteraction: "fotv",
    TechnologyInterface: "fotv",
    TechnologyProcess: "fotv",
    TechnologyService: "cfgostv",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "o"
  },
  Value: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "o",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "o",
    CommunicationNetwork: "o",
    Constraint: "no",
    Contract: "o",
    CourseOfAction: "o",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "no",
    Grouping: "cgnos",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "no",
    Path: "o",
    Plateau: "o",
    Principle: "no",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "no",
    Resource: "o",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "cgnos",
    ValueStream: "o",
    WorkPackage: "o"
  },
  ValueStream: {
    ApplicationCollaboration: "o",
    ApplicationComponent: "o",
    ApplicationEvent: "o",
    ApplicationFunction: "o",
    ApplicationInteraction: "o",
    ApplicationInterface: "o",
    ApplicationProcess: "o",
    ApplicationService: "o",
    Artifact: "o",
    Assessment: "no",
    BusinessActor: "o",
    BusinessCollaboration: "o",
    BusinessEvent: "o",
    BusinessFunction: "o",
    BusinessInteraction: "o",
    BusinessInterface: "o",
    BusinessObject: "o",
    BusinessProcess: "o",
    BusinessRole: "o",
    BusinessService: "o",
    Capability: "fotv",
    CommunicationNetwork: "o",
    Constraint: "nor",
    Contract: "o",
    CourseOfAction: "fortv",
    DataObject: "o",
    Deliverable: "o",
    Device: "o",
    DistributionNetwork: "o",
    Driver: "no",
    Equipment: "o",
    Facility: "o",
    Gap: "o",
    Goal: "nor",
    Grouping: "cfgnorstv",
    ImplementationEvent: "o",
    Junction: "acfginorstv",
    Location: "o",
    Material: "o",
    Meaning: "no",
    Node: "o",
    Outcome: "nor",
    Path: "o",
    Plateau: "o",
    Principle: "nor",
    Product: "o",
    Relationship: "o",
    Representation: "o",
    Requirement: "nor",
    Resource: "fotv",
    Stakeholder: "no",
    SystemSoftware: "o",
    TechnologyCollaboration: "o",
    TechnologyEvent: "o",
    TechnologyFunction: "o",
    TechnologyInteraction: "o",
    TechnologyInterface: "o",
    TechnologyProcess: "o",
    TechnologyService: "o",
    Value: "no",
    ValueStream: "cfgostv",
    WorkPackage: "o"
  },
  WorkPackage: {
    ApplicationCollaboration: "or",
    ApplicationComponent: "or",
    ApplicationEvent: "or",
    ApplicationFunction: "or",
    ApplicationInteraction: "or",
    ApplicationInterface: "or",
    ApplicationProcess: "or",
    ApplicationService: "or",
    Artifact: "or",
    Assessment: "no",
    BusinessActor: "or",
    BusinessCollaboration: "or",
    BusinessEvent: "or",
    BusinessFunction: "or",
    BusinessInteraction: "or",
    BusinessInterface: "or",
    BusinessObject: "or",
    BusinessProcess: "or",
    BusinessRole: "or",
    BusinessService: "or",
    Capability: "or",
    CommunicationNetwork: "or",
    Constraint: "nor",
    Contract: "or",
    CourseOfAction: "or",
    DataObject: "or",
    Deliverable: "aor",
    Device: "or",
    DistributionNetwork: "or",
    Driver: "no",
    Equipment: "or",
    Facility: "or",
    Gap: "o",
    Goal: "nor",
    Grouping: "acfgnorst",
    ImplementationEvent: "fot",
    Junction: "acfginorstv",
    Location: "or",
    Material: "or",
    Meaning: "no",
    Node: "or",
    Outcome: "nor",
    Path: "or",
    Plateau: "fort",
    Principle: "nor",
    Product: "or",
    Relationship: "o",
    Representation: "or",
    Requirement: "nor",
    Resource: "or",
    Stakeholder: "nor",
    SystemSoftware: "or",
    TechnologyCollaboration: "or",
    TechnologyEvent: "or",
    TechnologyFunction: "or",
    TechnologyInteraction: "or",
    TechnologyInterface: "or",
    TechnologyProcess: "or",
    TechnologyService: "or",
    Value: "no",
    ValueStream: "or",
    WorkPackage: "cfgost"
  }
};

// src/main/resources/archimate/model/rules.js
function matrixKey(conceptType) {
  return isRelationshipType(conceptType) ? "Relationship" : conceptType;
}
function isAllowedRelationship(relType, sourceType, targetType) {
  const allowed = relationsMatrix[matrixKey(sourceType)]?.[matrixKey(targetType)];
  return allowed !== void 0 && allowed.includes(RELATIONSHIP_LETTER[relType]);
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

// src/main/resources/archimate/model/types.js
var PLAIN_CONNECTION_TYPE = {
  TARGET_FILLED: 1,
  DASHED: 2,
  DOTTED: 4,
  SOURCE_FILLED: 8,
  TARGET_HOLLOW: 16,
  SOURCE_HOLLOW: 32,
  TARGET_OPEN: 64,
  SOURCE_OPEN: 128
};
var PLAIN_CONNECTION_LINE_MASK = PLAIN_CONNECTION_TYPE.DASHED | PLAIN_CONNECTION_TYPE.DOTTED;
var PLAIN_CONNECTION_SOURCE_ARROW_MASK = PLAIN_CONNECTION_TYPE.SOURCE_FILLED | PLAIN_CONNECTION_TYPE.SOURCE_HOLLOW | PLAIN_CONNECTION_TYPE.SOURCE_OPEN;
var PLAIN_CONNECTION_TARGET_ARROW_MASK = PLAIN_CONNECTION_TYPE.TARGET_FILLED | PLAIN_CONNECTION_TYPE.TARGET_HOLLOW | PLAIN_CONNECTION_TYPE.TARGET_OPEN;
function getConnectable(state, id) {
  return state.nodes[id] ?? state.connections[id];
}

// src/main/resources/archimate/model/label-expression.js
var ERROR_TEXT = "*** Error in Label Expression ***";
var RECURSION_TEXT = "*** Recursion Error in Label Expression ***";
var CORE_PREFIXES = /* @__PURE__ */ new Set(["model", "view", "mfolder", "vfolder", "parent", "source", "target"]);
var RELATION_PREFIXES = /* @__PURE__ */ new Set([
  "connection",
  "triggering",
  "access",
  "specialization",
  "composition",
  "assignment",
  "aggregation",
  "realization",
  "serving",
  "influence",
  "flow",
  "association"
]);
var OFFICIAL_PREFIX = new RegExp(
  `\\$(${[...CORE_PREFIXES].join("|")}|(?:${[...RELATION_PREFIXES].join("|")}):(?:source|target))\\{([^{}]*)\\}`,
  "g"
);
var ExpressionError = class extends Error {
};
var RecursionError = class extends Error {
};
function evaluateLabelExpression(model, objectId, expression) {
  const source = objectById(model, objectId);
  if (!source) return { text: "", diagnostics: [{ severity: "error", message: `Object '${objectId}' was not found.` }] };
  const configured = expression ?? ("labelExpression" in source ? source.labelExpression : void 0);
  if (configured === void 0 || configured === "") return { text: defaultLabel(model, source), diagnostics: [] };
  try {
    let text = configured.replace(/\\n/g, "\n").replace(OFFICIAL_PREFIX, (_match, prefix, token) => `\${${prefix}:${token}}`);
    const seen = /* @__PURE__ */ new Set();
    for (let pass = 0; pass < 10; pass++) {
      seen.add(text);
      const next = renderText(model, source, text, 0);
      if (next !== text && seen.has(next)) throw new RecursionError(RECURSION_TEXT);
      if (next === text || !next.includes("${")) {
        text = next;
        break;
      }
      text = next;
      if (pass === 9) throw new RecursionError(RECURSION_TEXT);
    }
    text = text.replace(/\\:/g, ":").replace(/\\\\/g, "\\");
    return { text, diagnostics: [] };
  } catch (error2) {
    const recursion = error2 instanceof RecursionError;
    const text = recursion ? RECURSION_TEXT : ERROR_TEXT;
    return {
      text,
      diagnostics: [{ severity: "error", message: error2 instanceof Error ? error2.message : text }]
    };
  }
}
function renderText(model, context, text, depth) {
  if (depth >= 10) throw new RecursionError(RECURSION_TEXT);
  let result = "";
  let cursor = 0;
  while (cursor < text.length) {
    const start = text.indexOf("${", cursor);
    if (start < 0) return result + text.slice(cursor);
    result += text.slice(cursor, start);
    const end = matchingBrace(text, start + 2);
    if (end < 0) throw new ExpressionError("Unclosed label expression.");
    const token = text.slice(start + 2, end);
    result += evaluateToken(model, context, token, depth + 1);
    cursor = end + 1;
  }
  return result;
}
function matchingBrace(text, from) {
  let nested = 0;
  for (let index = from; index < text.length; index++) {
    if (text[index] === "$" && text[index + 1] === "{") {
      nested++;
      index++;
    } else if (text[index] === "}") {
      if (nested === 0) return index;
      nested--;
    }
  }
  return -1;
}
function splitToken(token) {
  const parts = [];
  let current = "";
  let nested = 0;
  for (let index = 0; index < token.length; index++) {
    const char = token[index];
    if (char === "\\" && index + 1 < token.length) {
      current += char + token[++index];
    } else if (char === "$" && token[index + 1] === "{") {
      nested++;
      current += "${";
      index++;
    } else if (char === "}" && nested > 0) {
      nested--;
      current += char;
    } else if (char === ":" && nested === 0) {
      parts.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  parts.push(current);
  return parts;
}
function evaluateToken(model, context, token, depth) {
  const parts = splitToken(token);
  const command = parts[0];
  if (command === "if") {
    if (parts.length < 3 || parts.length > 4) throw new ExpressionError("Invalid if expression.");
    const condition = renderText(model, context, parts[1], depth);
    return renderText(model, context, condition.trim() ? parts[2] : parts[3] ?? "", depth);
  }
  if (command === "nvl") {
    if (parts.length !== 3) throw new ExpressionError("Invalid nvl expression.");
    const value = renderText(model, context, parts[1], depth);
    return value.trim() ? value : renderText(model, context, parts[2], depth);
  }
  if (command === "wordwrap") {
    if (parts.length < 3) throw new ExpressionError("Invalid wordwrap expression.");
    const width2 = Number.parseInt(parts[1], 10);
    if (!Number.isFinite(width2) || width2 < 1) throw new ExpressionError("Invalid wordwrap width.");
    return wordWrap(renderText(model, context, parts.slice(2).join(":"), depth), width2);
  }
  let prefix;
  let fieldIndex = 0;
  if (CORE_PREFIXES.has(parts[0])) {
    prefix = parts[0];
    fieldIndex = 1;
  } else if (RELATION_PREFIXES.has(parts[0]) && (parts[1] === "source" || parts[1] === "target")) {
    prefix = `${parts[0]}:${parts[1]}`;
    fieldIndex = 2;
  }
  const target = objectForPrefix(model, context, prefix);
  if (!target) return "";
  const field = parts[fieldIndex];
  const args = parts.slice(fieldIndex + 1);
  if (!prefix && field === "viewpoint" && "viewId" in context) {
    const viewpoint = model.views[context.viewId]?.viewpoint;
    return VIEWPOINTS.find((candidate) => candidate.id === viewpoint)?.name ?? viewpoint ?? "";
  }
  switch (field) {
    case "name":
      return objectName(target);
    case "documentation":
    case "doc":
      return "documentation" in target ? target.documentation : "";
    case "type":
      return objectType(target);
    case "specialization":
      return specialization(model, target);
    case "content":
      return "nodeType" in target && target.nodeType === "note" ? target.content : "";
    case "property":
      return propertyValue(propertiesOf(target), args.join(":"));
    case "properties":
      if (args.length >= 2) return propertyValues(propertiesOf(target), args.slice(1).join(":"), args[0]);
      return propertiesOf(target).map((property) => `${property.key}: ${property.value}`).join("\n");
    case "propertiesvalues":
      return propertiesOf(target).map((property) => property.value).join("\n");
    case "strength":
      return "kind" in target && target.kind === "relationship" ? target.strength ?? "" : "";
    case "accessType":
      return accessType(target);
    case "viewpoint":
      return "";
    default:
      return "${" + token + "}";
  }
}
function objectById(model, id) {
  if (id === model.info.id) return model.info;
  return model.nodes[id] ?? model.connections[id] ?? model.elements[id] ?? model.relationships[id] ?? model.views[id] ?? model.folders[id];
}
function actualObject(model, object) {
  if (!object) return void 0;
  if ("nodeType" in object && object.nodeType === "element") return model.elements[object.elementId];
  if ("nodeType" in object && object.nodeType === "ref") return model.views[object.refViewId];
  if ("connType" in object && object.relationshipId) return model.relationships[object.relationshipId];
  return object;
}
function objectForPrefix(model, context, prefix) {
  const actual = actualObject(model, context);
  if (!prefix) return actual;
  if (prefix === "model") return model.info;
  if (prefix === "view" && "viewId" in context) return model.views[context.viewId];
  if (prefix === "mfolder" && actual && "folderId" in actual) return model.folders[actual.folderId];
  if (prefix === "vfolder" && "viewId" in context) return model.folders[model.views[context.viewId]?.folderId];
  if (prefix === "parent") {
    if ("nodeType" in context) return actualObject(model, model.nodes[context.parentId] ?? model.views[context.parentId]);
    if ("connType" in context) return actualObject(model, getConnectable(model, context.sourceId));
    if ("kind" in context && context.kind === "folder") return context.parentId ? model.folders[context.parentId] : void 0;
  }
  if ((prefix === "source" || prefix === "target") && "connType" in context) {
    return actualObject(
      model,
      getConnectable(model, prefix === "source" ? context.sourceId : context.targetId)
    );
  }
  if (prefix.endsWith(":source") || prefix.endsWith(":target")) {
    const direction = prefix.endsWith(":source") ? "source" : "target";
    const relationKind = prefix.slice(0, prefix.indexOf(":"));
    return linkedObject(model, context, relationKind, direction);
  }
  return void 0;
}
function linkedObject(model, context, relationKind, direction) {
  const connectable = "nodeType" in context || "connType" in context ? context : void 0;
  if (connectable) {
    const connectionIds = direction === "source" ? connectable.targetConnectionIds : connectable.sourceConnectionIds;
    for (const id of connectionIds) {
      const connection = model.connections[id];
      const rel = connection?.relationshipId ? model.relationships[connection.relationshipId] : void 0;
      const type = rel?.type.toLowerCase() ?? "connection";
      if (type.includes(relationKind)) {
        return actualObject(
          model,
          getConnectable(
            model,
            direction === "source" ? connection.sourceId : connection.targetId
          )
        );
      }
    }
  }
  const actual = actualObject(model, context);
  if (actual && "kind" in actual && (actual.kind === "element" || actual.kind === "relationship")) {
    for (const rel of Object.values(model.relationships)) {
      const matchesEndpoint = direction === "source" ? rel.targetId === actual.id : rel.sourceId === actual.id;
      if (matchesEndpoint && rel.type.toLowerCase().includes(relationKind)) {
        return model.elements[direction === "source" ? rel.sourceId : rel.targetId] ?? model.relationships[direction === "source" ? rel.sourceId : rel.targetId];
      }
    }
  }
  return void 0;
}
function propertiesOf(object) {
  return "properties" in object ? object.properties : [];
}
function propertyValue(properties, key) {
  return properties.find((property) => property.key === key)?.value ?? "";
}
function propertyValues(properties, key, separator) {
  return properties.filter((property) => property.key === key).map((property) => property.value).join(separator);
}
function specialization(model, object) {
  if (!("profileIds" in object)) return "";
  return model.profiles[object.profileIds[0]]?.name ?? "";
}
function objectName(object) {
  if ("nodeType" in object && object.nodeType === "note") {
    return object.legendOptions ? object.name ?? "Legend" : object.content;
  }
  if ("name" in object) return object.name ?? "";
  return "";
}
function objectType(object) {
  if ("kind" in object && object.kind === "element") return elementLabel(object.type);
  if ("kind" in object && object.kind === "relationship") return relationshipLabel(object.type);
  if ("kind" in object && object.kind === "view") return "View";
  if ("kind" in object && object.kind === "folder") return "Folder";
  if ("nodeType" in object) return object.nodeType === "group" ? "Group" : object.nodeType === "note" ? "Note" : "View Reference";
  if ("connType" in object) return "Connection";
  return "Model";
}
function accessType(object) {
  if (!("kind" in object) || object.kind !== "relationship" || object.type !== "AccessRelationship") return "";
  return ["Write", "Read", "Access", "Read/Write"][object.accessType ?? 0] ?? "";
}
function defaultLabel(model, object) {
  const actual = actualObject(model, object) ?? object;
  return objectName(actual);
}
function wordWrap(text, width2) {
  const inputLines = text.match(/[^\n]*\n|[^\n]+/g) ?? [];
  return inputLines.map((line) => {
    if (line.length <= width2) return line;
    const words = line.match(/.*? |.+$/g) ?? [];
    const completed = [];
    let current = "";
    for (const word of words) {
      if (current.length + word.length <= width2) current += word;
      else if (current.length + word.trim().length <= width2) current += word.trim();
      else {
        if (current) completed.push(current);
        current = word;
      }
    }
    if (current) completed.push(current);
    return completed.join("\n");
  }).join("");
}

// src/main/core/layout.js
var unique = (a) => [...new Set(a)];
var sum = (a) => a.reduce((x, y) => x + y, 0);
var mean = (a) => sum(a) / a.length;
var groupBy = (list, key) => {
  const groups = /* @__PURE__ */ new Map();
  for (const item of list) {
    const k = key(item);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(item);
  }
  return groups;
};
function isotonic(values3, weights) {
  const blocks = [];
  values3.forEach((v, i) => {
    const w = weights[i];
    blocks.push({ w, s: v * w, n: 1 });
    while (blocks.length > 1) {
      const b = blocks.at(-1), a = blocks.at(-2);
      if (a.s / a.w <= b.s / b.w) break;
      a.w += b.w;
      a.s += b.s;
      a.n += b.n;
      blocks.pop();
    }
  });
  return blocks.flatMap((b) => Array(b.n).fill(b.s / b.w));
}
function layered(items, pairs, horizontal, gap) {
  const children = new Map(items.map((n) => [n, []]));
  for (const [a, b] of pairs) if (a !== b) children.get(a).push(b);
  const active = /* @__PURE__ */ new Set(), done = /* @__PURE__ */ new Set(), order = [], dag = [];
  function visit(n) {
    if (done.has(n)) return;
    active.add(n);
    for (const t of children.get(n)) {
      if (active.has(t)) dag.push([t, n]);
      else {
        visit(t);
        dag.push([n, t]);
      }
    }
    active.delete(n);
    done.add(n);
    order.unshift(n);
  }
  items.forEach(visit);
  const out = groupBy(dag, (p) => p[0]);
  for (const n of items) n.rank = 0;
  for (const n of order) for (const [, t] of out.get(n) || []) t.rank = Math.max(t.rank, n.rank + 1);
  const ranks = Array.from({ length: Math.max(...items.map((n) => n.rank)) + 1 }, () => []);
  for (const n of items) ranks[n.rank].push(n);
  const prev = /* @__PURE__ */ new Map(), next = /* @__PURE__ */ new Map();
  function connect(a, b) {
    if (!next.has(a)) next.set(a, []);
    if (!prev.has(b)) prev.set(b, []);
    next.get(a).push(b);
    prev.get(b).push(a);
  }
  for (let [a, b] of dag) {
    for (let r = a.rank + 1; r < b.rank; r++) {
      const dummy = { w: 4, h: 4 };
      ranks[r].push(dummy);
      connect(a, dummy);
      a = dummy;
    }
    connect(a, b);
  }
  const number = (row) => row.forEach((n, i) => n.pos = i);
  ranks.forEach(number);
  const reverse = [...ranks].reverse();
  for (let pass = 0; pass < 16; pass++) {
    const neighbors = pass % 2 ? next : prev;
    for (const row of pass % 2 ? reverse : ranks) {
      for (const n of row) {
        const adjacent = neighbors.get(n);
        n.score = adjacent ? mean(adjacent.map((t) => t.pos)) : n.pos;
      }
      row.sort((a, b) => a.score - b.score);
      number(row);
    }
  }
  const breadth = (n) => horizontal ? n.h : n.w, depth = (n) => horizontal ? n.w : n.h;
  const crossGap = 48;
  for (const row of ranks) {
    let x = 0;
    for (const n of row) {
      n.offset = x + breadth(n) / 2;
      x += breadth(n) + crossGap;
    }
    for (const n of row) n.center = n.offset - (x - crossGap) / 2;
  }
  for (let k = 0; k < 8; k++)
    for (const row of k % 2 ? reverse : ranks) {
      const weights = [];
      const targets = row.map((n) => {
        const adj = (prev.get(n) || []).concat(next.get(n) || []);
        weights.push(1 + adj.length);
        return mean([n.center, ...adj.map((t) => t.center)]) - n.offset;
      });
      isotonic(targets, weights).forEach((v, i) => row[i].center = v + row[i].offset);
    }
  const start = Math.min(...items.map((n) => n.center - breadth(n) / 2));
  let y = 0;
  for (const row of ranks) {
    const size = Math.max(...row.map(depth));
    for (const n of row) {
      const u = Math.round(n.center - breadth(n) / 2 - start), v = Math.round(y + (size - depth(n)) / 2);
      n.x = horizontal ? v : u;
      n.y = horizontal ? u : v;
    }
    y += size + gap;
  }
}
var right = (b) => b.x + b.w;
var bottom = (b) => b.y + b.h;
var cx = (b) => b.x + b.w / 2;
var cy = (b) => b.y + b.h / 2;
var pad = (b, d) => ({ x: b.x - d, y: b.y - d, w: b.w + 2 * d, h: b.h + 2 * d });
var overlap = (a, b) => a.x < right(b) && b.x < right(a) && a.y < bottom(b) && b.y < bottom(a);
var segment = (a, b) => ({
  x: Math.min(a.x, b.x),
  y: Math.min(a.y, b.y),
  w: Math.abs(a.x - b.x),
  h: Math.abs(a.y - b.y)
});
var distance = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
var header = 36;
var width = (s) => sum(
  Array.from(
    String(s),
    (c) => /[ilI., ']/.test(c) ? 4 : /[MW@%]/.test(c) ? 13 : c.codePointAt(0) > 1024 ? 16 : 9
  )
);
function wrap(text, max) {
  const lines = [];
  let line = "";
  for (const word of String(text).split(/\s+/)) {
    if (line && width(line + " " + word) > max) {
      lines.push(line);
      line = "";
    }
    if (line) line += " ";
    for (const c of word) {
      if (width(line + c) > max) {
        lines.push(line);
        line = "";
      }
      line += c;
    }
  }
  if (line) lines.push(line);
  return lines;
}
function place(graph, spec, extra) {
  const nodes = graph.nodes.map((n) => spec.measure(n, spec));
  const byId2 = new Map(nodes.map((n) => [n.id, n])), groups = groupBy(nodes, (n) => n.parent);
  const horizontal = graph.direction === "LR";
  function placeLevel(parent) {
    const row = groups.get(parent);
    if (!row) return;
    for (const n of row) placeLevel(n.id);
    function child(id) {
      let n = byId2.get(id);
      while (n && n.parent !== parent) n = byId2.get(n.parent);
      return n;
    }
    const pairs = graph.edges.map((e) => [child(e.from), child(e.to)]).filter(([a, b]) => a && b && a !== b);
    layered(row, pairs, horizontal, (horizontal ? 164 : 96) + extra);
    if (parent != null) {
      const n = byId2.get(parent), margin = 32 + extra / 2;
      n.group = true;
      n.w = Math.max(width(n.title) + 50, Math.max(...row.map(right)) + 2 * margin);
      n.h = Math.max(...row.map(bottom)) + 2 * margin + header;
      for (const t of row) {
        t.x += margin;
        t.y += margin + header;
      }
    }
  }
  placeLevel(void 0);
  function shift(id, x, y) {
    for (const n of groups.get(id) || []) {
      n.x += x;
      n.y += y;
      shift(n.id, n.x, n.y);
    }
  }
  shift(void 0, 0, 0);
  return { nodes, byId: byId2 };
}
function heapPush(h, item) {
  let i = h.length;
  while (i && h[i - 1 >> 1].cost > item.cost) {
    h[i] = h[i - 1 >> 1];
    i = i - 1 >> 1;
  }
  h[i] = item;
}
function heapPop(h) {
  const head = h[0], last = h.pop();
  if (h.length) {
    let i = 0;
    while (2 * i + 1 < h.length) {
      let j = 2 * i + 1;
      if (j + 1 < h.length && h[j + 1].cost < h[j].cost) j++;
      if (h[j].cost >= last.cost) break;
      h[i] = h[j];
      i = j;
    }
    h[i] = last;
  }
  return head;
}
function route(a, b, boxes, used, horizontal, offsets) {
  const ports = (n, output) => {
    const offset = offsets[output ? 0 : 1];
    const x = cx(n) + offset, y = cy(n) + offset + (n.group ? header / 2 : 0);
    const sides = [
      [right(n), y, 1, 0],
      [x, bottom(n), 0, 1],
      [n.x, y, -1, 0],
      [x, n.y, 0, -1]
    ];
    return sides.flatMap(([x2, y2, dx, dy], i) => {
      if (n.group && i === 3) return [];
      const busy = used.filter(
        (t) => dx ? t.w && (t.x === x2 || right(t) === x2) : t.h && (t.y === y2 || bottom(t) === y2)
      );
      const base = dx ? cy(n) + (n.group ? header / 2 : 0) : cx(n);
      const limit2 = (dx ? n.h - (n.group ? header : 0) : n.w) / 2 - 12;
      const options = [offset, 0, -18, 18, -32, 32, -48, 48, -64, 64].filter((v) => Math.abs(v) <= limit2);
      const shift = options.find((v) => busy.every((t) => Math.abs((dx ? t.y : t.x) - base - v) >= 10));
      const fallback = limit2 < 0 ? 0 : Math.min(limit2, Math.max(-limit2, offset));
      if (dx) y2 = base + (shift ?? fallback);
      else x2 = base + (shift ?? fallback);
      const p = { x: x2, y: y2 }, q = { x: x2 + dx * 16, y: y2 + dy * 16 };
      if (boxes.some((t) => t.id !== n.id && overlap(segment(p, q), t))) return [];
      const preferred = (horizontal ? 0 : 1) + (output ? 0 : 2);
      return [
        {
          p,
          q,
          i,
          cost: (shift == null ? 120 : 0) + (i === preferred ? 0 : (i + 2) % 4 === preferred ? 88 : 36)
        }
      ];
    });
  };
  const starts = ports(a, true), ends = ports(b, false);
  if (a === b) {
    starts.splice(1);
    ends.splice(0, 1);
  }
  const points = starts.concat(ends).map((t) => t.q);
  function axis(key, end) {
    const arr = unique([...boxes.flatMap((t) => [t[key], end(t)]), ...points.map((p) => p[key])]).sort(
      (a2, b2) => a2 - b2
    );
    return [
      arr[0] - 24,
      ...arr.flatMap((x, i) => arr[i + 1] - x > 32 ? [x, (x + arr[i + 1]) / 2] : [x]),
      arr.at(-1) + 24
    ];
  }
  const xs = axis("x", right), ys = axis("y", bottom), w = xs.length;
  const id = (p) => ys.indexOf(p.y) * w + xs.indexOf(p.x);
  const endMap = new Map(ends.map((t) => [id(t.q), t]));
  const best = /* @__PURE__ */ new Map(), heap = [];
  function push(pos, dir, p, cost, prev) {
    const k = pos * 2 + dir;
    if ((best.get(k) ?? Infinity) <= cost) return;
    best.set(k, cost);
    heapPush(heap, { pos, dir, p, cost, prev });
  }
  for (const t of starts) push(id(t.q), t.i % 2, t.q, t.cost, { p: t.p });
  let target, limit = Infinity;
  while (heap.length) {
    const cur = heapPop(heap);
    if (cur.cost >= limit) break;
    if (cur.cost > best.get(cur.pos * 2 + cur.dir)) continue;
    const end = endMap.get(cur.pos);
    if (end) {
      const cost = cur.cost + end.cost + (cur.dir === end.i % 2 ? 0 : 28);
      if (cost < limit) {
        limit = cost;
        target = { p: end.p, prev: cur };
      }
    }
    const i = cur.pos % w, j = Math.floor(cur.pos / w);
    for (const [u, v] of [
      [i + 1, j],
      [i - 1, j],
      [i, j + 1],
      [i, j - 1]
    ]) {
      if (xs[u] == null || ys[v] == null) continue;
      const p = { x: xs[u], y: ys[v] }, dir = u === i ? 1 : 0, s = segment(cur.p, p);
      if (boxes.some((t) => overlap(s, t))) continue;
      let cost = cur.cost + distance(cur.p, p) + (dir === cur.dir ? 0 : 32);
      for (const t of used) if (overlap(s, pad(t, 3))) cost += dir === Number(!t.w) ? 36 : 7;
      push(v * w + u, dir, p, cost, cur);
    }
  }
  if (!target) return;
  const path = [];
  for (let t = target; t; t = t.prev) {
    const p = path[0], q = path[1];
    if (q && (q.x === p.x && p.x === t.p.x || q.y === p.y && p.y === t.p.y)) path.shift();
    path.unshift(t.p);
  }
  return path;
}
function segments(path) {
  return path.slice(1).map((b, i) => segment(path[i], b));
}
function caption(edge, blocks, tracks) {
  const lines = wrap(edge.label, 128);
  if (!lines.length) return;
  const w = Math.max(...lines.map(width)) * 0.82 + 16, h = lines.length * 15 + 6;
  let best, score = Infinity;
  const parts = segments(edge.points);
  for (const s of parts) {
    for (const f of [0.5, 0.32, 0.68, 0.15, 0.85]) {
      const x = s.x + f * s.w - w / 2, y = s.y + f * s.h - h / 2;
      for (const d of [0, 1, -1, 2, -2]) {
        const box = { x: x + (s.h ? d * (w / 2 + 6) : 0), y: y + (s.w ? d * (h / 2 + 5) : 0), w, h, lines };
        const cost = blocks.filter((b) => overlap(pad(box, 3), b)).length * 1e5 + tracks.filter((t) => overlap(box, t)).length * 25 + Math.abs(d) * 18 + Math.abs(0.5 - f) * 10 + Math.max(0, (s.w ? w : h) + 14 - s.w - s.h);
        if (cost < score) {
          score = cost;
          best = box;
        }
      }
    }
  }
  blocks.push(best);
  return best;
}
function layout(graph, spec = {}) {
  const horizontal = graph.direction === "LR";
  for (const extra of [0, 64, 160]) {
    const { nodes, byId: byId2 } = place(graph, spec, extra);
    const blocks = nodes.map((n) => n.group ? { ...n, h: header } : n);
    const boxes = blocks.map((n) => ({ ...pad(n, 10), id: n.id }));
    const used = [], edges = [];
    const offset = new Map(graph.edges.map((e) => [e, [0, 0]]));
    for (const [side, other, k] of [
      ["from", "to", 0],
      ["to", "from", 1]
    ]) {
      const coordinate = horizontal ? cy : cx;
      for (const list of groupBy(graph.edges, (e) => e[side]).values()) {
        list.sort((a, b) => coordinate(byId2.get(a[other])) - coordinate(byId2.get(b[other])));
        list.forEach(
          (e, i) => offset.get(e)[k] = (i - (list.length - 1) / 2) * Math.min(24, 60 / list.length)
        );
      }
    }
    let failure;
    for (const e of graph.edges) {
      const points = route(byId2.get(e.from), byId2.get(e.to), boxes, used, horizontal, offset.get(e));
      if (!points) {
        failure = e;
        break;
      }
      edges.push({ ...e, points });
      used.push(...segments(points));
    }
    if (failure) {
      if (extra === 160) throw new Error("Routage impossible : " + failure.from + " \u2192 " + failure.to);
      continue;
    }
    for (const e of edges) e.caption = caption(e, blocks, used);
    const bounds = nodes.concat(blocks, used);
    const x = Math.min(0, ...bounds.map((b) => b.x)) - 28, y = Math.min(0, ...bounds.map((b) => b.y)) - 28;
    return {
      ...graph,
      nodes,
      edges,
      x,
      y,
      w: Math.max(0, ...bounds.map(right)) - x + 28,
      h: Math.max(0, ...bounds.map(bottom)) - y + 28
    };
  }
}
var esc = (s) => String(s).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, "").replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[c]);
var xy = (p) => p.x + " " + p.y;
function pathData(ps, curved) {
  if (!curved) return "M" + ps.map(xy).join(" L");
  let d = "M" + xy(ps[0]);
  for (let i = 1; i < ps.length - 1; i++) {
    const p = ps[i], a = ps[i - 1], b = ps[i + 1];
    const radius = Math.min(36, distance(a, p) / 2, distance(b, p) / 2);
    const near = (t) => ({ x: p.x + radius * Math.sign(t.x - p.x), y: p.y + radius * Math.sign(t.y - p.y) });
    d += " L" + xy(near(a)) + " C" + xy(p) + " " + xy(p) + " " + xy(near(b));
  }
  const last = ps.at(-1);
  if (ps.length === 2) {
    const mid = { x: (ps[0].x + last.x) / 2, y: (ps[0].y + last.y) / 2 };
    return d + " C" + xy(mid) + " " + xy(mid) + " " + xy(last);
  }
  return d + " L" + xy(last);
}

// src/main/archimate/model.js
var catalog = {
  elements: ELEMENT_TYPE_MAP,
  relationships: RELATIONSHIP_TYPE_NAMES,
  viewpoints: VIEWPOINTS
};
var values = Object.values;
var props = (p) => Array.isArray(p) ? p : Object.entries(p || {}).map(([key, value]) => ({ key, value }));
var rows = (list) => Array.isArray(list) ? list : Object.entries(list || {}).map(([id, v]) => ({ id, ...v }));
function error(state, id, message, severity = "error") {
  state.issues.push({ severity, id, message });
}
function normalize(input) {
  if (!input || typeof input !== "object") throw Error("Mod\xE8le invalide");
  const state = {
    info: input.info || { name: input.name || "", id: "model" },
    folders: input.folders || {},
    assets: input.assets || {},
    profiles: input.profiles || {},
    issues: [...input.issues || []]
  };
  const ids = /* @__PURE__ */ new Set();
  function table(key, list, defaults = {}) {
    const out = state[key] = /* @__PURE__ */ Object.create(null);
    if (list != null && typeof list !== "object") {
      error(state, key, "Liste ou dictionnaire attendu");
      return out;
    }
    for (const entry of rows(list)) {
      const id = entry?.id;
      if (typeof id !== "string" || !id || ids.has(id)) {
        error(state, id, "Identifiant manquant ou dupliqu\xE9");
        continue;
      }
      ids.add(id);
      out[id] = {
        name: entry.label || "",
        documentation: "",
        profileIds: [],
        ...defaults,
        ...entry,
        properties: props(entry.properties)
      };
    }
    return out;
  }
  if (!input.elements && !input.nodes) error(state, "model", "Liste elements manquante");
  const elements = table("elements", input.elements ?? input.nodes, { kind: "element" });
  const rels = table("relationships", input.relationships ?? input.edges, { kind: "relationship" });
  const views = table("views", input.views, { kind: "view" });
  const nodes = table("nodes", input.elements ? input.nodes : [], { nodeType: "element" });
  const connections = table("connections", input.connections);
  for (const v of values(views)) {
    if (v.layout != null && !["native", "auto"].includes(v.layout)) error(state, v.id, "Placement invalide");
    if (v.showNestedRelationships != null && typeof v.showNestedRelationships !== "boolean")
      error(state, v.id, "showNestedRelationships attend un bool\xE9en");
    if (v.view && !views[v.view] && values(views).filter((w) => w.name === v.view).length !== 1)
      error(state, v.id, "Vue absente ou ambigu\xEB");
    if (v.childIds && v.viewpoint && !VIEWPOINTS.some((p) => p.id === v.viewpoint))
      error(state, v.id, "Point de vue inconnu", "warning");
  }
  const concept = (id) => elements[id] || rels[id];
  const endpoint = (e) => ({ conceptId: e.id, conceptType: e.type });
  for (const n of values(elements)) {
    if (n.type === "Junction" && !["or", "and"].includes(n.junctionType ?? "and"))
      error(state, n.id, "Jonction inconnue");
    if (typeof n.type !== "string" || !Object.hasOwn(ELEMENT_TYPE_MAP, n.type))
      error(state, n.id, "Type inconnu : " + n.type);
    const seen = /* @__PURE__ */ new Set([n.id]);
    for (let id = n.parent; id; id = elements[id].parent) {
      if (!elements[id] || seen.has(id)) {
        error(state, n.id, "Parent absent ou cyclique : " + id);
        delete n.parent;
        break;
      }
      seen.add(id);
    }
  }
  for (const r of values(rels)) {
    r.sourceId ??= r.from;
    r.targetId ??= r.to;
    if (typeof r.type === "string" && !r.type.endsWith("Relationship")) r.type += "Relationship";
  }
  for (const r of values(rels)) {
    const a = concept(r.sourceId), b = concept(r.targetId);
    if (!a || !b) {
      error(state, r.id, "Extr\xE9mit\xE9 absente : " + (!a ? r.sourceId : r.targetId));
      continue;
    }
    if (!RELATIONSHIP_TYPE_NAMES.includes(r.type) || ![a, b].every(
      (e) => Object.hasOwn(ELEMENT_TYPE_MAP, e.type) || RELATIONSHIP_TYPE_NAMES.includes(e.type)
    ) || !enumerateRelationshipCandidates(endpoint(a), endpoint(b), void 0, [r.type], state).length)
      error(state, r.id, "Relation interdite : " + a.type + " \u2192 " + r.type + " \u2192 " + b.type);
    if (r.type === "AccessRelationship" && ![0, 1, 2, 3].includes(r.accessType ?? 0))
      error(state, r.id, "Mode d\u2019acc\xE8s invalide");
    if (r.directed != null && typeof r.directed !== "boolean") error(state, r.id, "Orientation invalide");
    if (r.strength != null && typeof r.strength !== "string") error(state, r.id, "Force invalide");
  }
  const done = /* @__PURE__ */ new Set(), active = /* @__PURE__ */ new Set();
  function visit(r) {
    if (!r || done.has(r.id)) return;
    if (active.has(r.id)) {
      error(state, r.id, "Cycle de r\xE9f\xE9rences entre relations");
      return;
    }
    active.add(r.id);
    visit(rels[r.sourceId]);
    visit(rels[r.targetId]);
    active.delete(r.id);
    done.add(r.id);
  }
  values(rels).forEach(visit);
  done.clear();
  active.clear();
  function checkGraph(entry, table2, links) {
    if (!entry || done.has(entry.id)) return;
    if (active.has(entry.id)) {
      error(state, entry.id, "Cycle de r\xE9f\xE9rences graphiques");
      return;
    }
    active.add(entry.id);
    for (const key of links) checkGraph(table2[entry[key]], table2, links);
    active.delete(entry.id);
    done.add(entry.id);
  }
  for (const v of values(views)) {
    const seen = /* @__PURE__ */ new Set();
    let target = v;
    while (target?.view) {
      if (seen.has(target.id)) {
        error(state, v.id, "R\xE9f\xE9rence circulaire de vue");
        break;
      }
      seen.add(target.id);
      try {
        target = findView(state, target.view);
      } catch {
        break;
      }
    }
  }
  for (const c of values(connections)) checkGraph(c, connections, ["sourceId", "targetId"]);
  for (const n of values(nodes)) {
    checkGraph(n, nodes, ["parentId"]);
    if (n.parentId && n.parentId !== n.viewId && nodes[n.parentId]?.viewId !== n.viewId)
      error(state, n.id, "Parent graphique absent");
  }
  for (const n of values(nodes)) {
    if (!views[n.viewId]) error(state, n.id, "Vue absente");
    if (n.bounds && (!Number.isFinite(n.bounds.width) || !Number.isFinite(n.bounds.height) || n.bounds.width <= 0 || n.bounds.height <= 0 || !Number.isFinite(n.bounds.x ?? 0) || !Number.isFinite(n.bounds.y ?? 0))) {
      error(state, n.id, "Dimensions invalides");
      delete n.bounds;
    }
    if (n.nodeType === "ref" && !views[n.refViewId]) error(state, n.id, "Vue cible absente : " + n.refViewId);
    if (n.nodeType === "element" && !elements[n.elementId])
      error(state, n.id, "Concept absent : " + n.elementId);
    if (n.imagePath && !Object.hasOwn(state.assets, n.imagePath))
      error(state, n.id, "Image absente : " + n.imagePath, "warning");
    if (elements[n.elementId] && !isAllowedElementInViewpoint(views[n.viewId]?.viewpoint, elements[n.elementId].type))
      error(state, n.id, "Hors point de vue", "warning");
  }
  for (const e of values(connections)) {
    if (e.relationshipId && !rels[e.relationshipId])
      error(state, e.id, "Relation absente : " + e.relationshipId);
    for (const key of ["sourceId", "targetId"]) {
      const target = nodes[e[key]] || connections[e[key]];
      if (!target || target.viewId !== e.viewId) error(state, e.id, "Extr\xE9mit\xE9 graphique absente : " + e[key]);
      else if (rels[e.relationshipId] && rels[e.relationshipId][key] !== (target.elementId || target.relationshipId))
        error(state, e.id, "Extr\xE9mit\xE9 graphique incoh\xE9rente : " + e[key]);
    }
  }
  for (const entry of [...values(nodes), ...values(connections)])
    if (entry.labelExpression) {
      for (const issue of evaluateLabelExpression(state, entry.id, entry.labelExpression).diagnostics)
        error(state, entry.id, issue.message, issue.severity);
    }
  return state;
}
function validate(input) {
  const state = normalize(input);
  for (const view of values(state.views))
    if (!isDiagram(state, view) && !view.view) {
      try {
        state.issues.push(...select(state, view).issues);
      } catch (e) {
        error(state, view.id, e.message);
      }
    }
  return state.issues;
}
function isDiagram(state, v) {
  return Array.isArray(v.childIds) || values(state.nodes).some((n) => n.viewId === v.id);
}
function findView(state, name) {
  if (state.views[name]) return state.views[name];
  const matches = values(state.views).filter((v) => v.name === name);
  if (matches.length !== 1) throw Error("Vue inconnue ou ambigu\xEB : " + name);
  return matches[0];
}
function select(state, v) {
  const all = values(state.elements), rels = values(state.relationships), issues = [];
  for (const field of ["include", "exclude", "expand", "excludeEdges"])
    if (v[field] != null && !(field === "expand" && typeof v[field] === "boolean") && (!Array.isArray(v[field]) || !v[field].every((s) => typeof s === "string")))
      throw Error(field + " attend une liste de cha\xEEnes");
  const issue = (id, message, severity = "warning") => issues.push({ id, message, severity });
  for (const [key, allowed] of Object.entries({
    direction: ["LR", "TB"],
    routing: ["ortho", "spline"],
    viewpointMode: ["filter", "validate"]
  })) {
    if (v[key] != null && !allowed.includes(v[key])) issue(v.id || "view", key + " invalide", "error");
  }
  const vp = v.viewpoint;
  if (vp && !VIEWPOINTS.some((p) => p.id === vp)) issue(vp, "Point de vue inconnu");
  function match(s) {
    if (s === "*") return all.map((e) => e.id);
    for (const key of ["type", "tag", "layer"])
      if (s.startsWith(key + ":")) {
        const value = s.slice(key.length + 1);
        return all.filter(
          (e) => key === "type" ? e.type === value : key === "tag" ? e.tags?.includes(value) : ELEMENT_TYPE_MAP[e.type]?.layer === value
        ).map((e) => e.id);
      }
    const ref = s.replace(/^->|->$/g, "").trim().replace(/\.\*\*?$/, "");
    const candidates = state.elements[ref] ? [state.elements[ref]] : all.filter((e) => e.name === ref);
    if (candidates.length !== 1) {
      issue(ref, "S\xE9lecteur inconnu ou ambigu", "error");
      return [];
    }
    const id = candidates[0].id;
    if (s.endsWith(".*") || s.endsWith(".**"))
      return all.filter((n) => {
        for (let p = n.parent; p; p = state.elements[p]?.parent) {
          if (p === id) return true;
          if (s.endsWith(".*")) break;
        }
        return false;
      }).map((e) => e.id);
    return [
      id,
      ...rels.flatMap(
        (r) => s.startsWith("->") && r.targetId === id ? [r.sourceId] : s.endsWith("->") && r.sourceId === id ? [r.targetId] : []
      )
    ];
  }
  const ids = new Set((v.include ?? ["*"]).flatMap(match));
  for (const id of (v.exclude || []).flatMap(match)) ids.delete(id);
  const nodes = [];
  for (const e of all)
    if (ids.has(e.id)) {
      if (!isAllowedElementInViewpoint(vp, e.type)) {
        if (v.viewpointMode !== "validate") continue;
        issue(e.id, "\xC9l\xE9ment hors du point de vue " + vp);
      }
      nodes.push({
        ...e.style,
        id: e.id,
        elementId: e.id,
        nodeType: "element",
        figureType: e.figureType ?? e.style?.figureType,
        parent: e.parent
      });
    }
  const visible = new Set(nodes.map((n) => n.id));
  for (const n of nodes) if (!visible.has(n.parent)) delete n.parent;
  const remaining = rels.filter((r) => !v.excludeEdges?.includes(r.id));
  const links = [];
  for (let changed = true; changed; ) {
    changed = false;
    for (const r of remaining)
      if (!visible.has(r.id) && visible.has(r.sourceId) && visible.has(r.targetId)) {
        links.push(r);
        visible.add(r.id);
        changed = true;
      }
  }
  const targeted = new Set(links.flatMap((r) => [r.sourceId, r.targetId]));
  const groups = groupBy(
    links,
    (r) => JSON.stringify([
      r.sourceId,
      r.targetId,
      r.type,
      r.accessType ?? 0,
      r.strength ?? "",
      !!r.directed,
      r.profileIds,
      targeted.has(r.id) || v.expand === true || v.expand?.includes?.(r.id) || v.aggregate === false ? r.id : null
    ])
  );
  const edges = [...groups.values()].map((list) => {
    const r = list[0], names = new Set(list.map((t) => t.name));
    return {
      id: r.id,
      relationshipId: r.id,
      relations: list.map((t) => t.id),
      from: r.sourceId,
      to: r.targetId,
      label: v.labels?.[r.id] ?? (names.size === 1 ? r.name : list.length + " relations")
    };
  });
  return { nodes, edges, issues };
}

// src/main/archimate/svg-tree.js
var Fragment = "fragment";
var Children = {
  map: (v, f) => [v].flat(Infinity).map(f),
  count: (v) => [v].flat(Infinity).filter(Boolean).length
};
var isValidElement = (v) => !!v?.props;
var cloneElement = (v, p) => ({ ...v, props: { ...v.props, ...p } });
function hSvg(type, props2, ...children) {
  const p = { ...props2 };
  if (children.length) p.children = children.length === 1 ? children[0] : children;
  return typeof type === "function" ? type(p) : { type, props: p };
}
function label(x, y, value, size = 12, fill = "#182940", weight = 400, anchor = "middle") {
  return '<text x="' + Number(x) + '" y="' + Number(y) + '" text-anchor="' + anchor + '" font-size="' + Math.round(size) + '" fill="' + esc(/url\s*\(/i.test(fill) ? "#182940" : fill) + '" font-weight="' + esc(weight) + '">' + esc(value) + "</text>";
}
function nativeText({ x = 0, y = 0, width: width2, height, children }) {
  const style = children.props.style || {}, size = Math.round(style.fontSize || 12);
  const align = style.textAlign || "center";
  const anchor = align === "left" ? "start" : align === "right" ? "end" : "middle";
  const step = size * 1.2;
  const available = Math.max(1, (width2 - 8) * 17 / size);
  const lines = String(children.props.children ?? "").split(/\r\n?|\n/).flatMap(
    (line) => width(line) > available ? wrap(line, available).filter(Boolean) : [line]
  );
  const top = style.justifyContent === "flex-start" ? 3 : Math.max(2, (height - lines.length * step) / (style.justifyContent === "flex-end" ? 1 : 2));
  const left = x + (anchor === "start" ? 4 : anchor === "end" ? width2 - 4 : width2 / 2);
  return '<g font-family="' + esc(style.fontFamily || "Arial") + '" font-style="' + esc(style.fontStyle || "normal") + '" opacity="' + (style.opacity ?? 1) + '">' + lines.map((s, i) => label(left, y + top + size + i * step, s, size, style.color, style.fontWeight, anchor)).join("") + "</g>";
}
function serialize(v) {
  if (v == null || typeof v === "boolean") return "";
  if (Array.isArray(v)) return v.map(serialize).join("");
  if (!v.props) return esc(v);
  const { type, props: props2 } = v;
  if (type === Fragment) return serialize(props2.children);
  if (type === "foreignObject") return nativeText(props2);
  if (type === "text")
    return label(props2.x, props2.y, props2.children, props2.fontSize, props2.fill, props2.fontWeight, "start");
  let attrs = "";
  for (const [key, value] of Object.entries(props2)) {
    if (value == null || ["style", "key", "children"].includes(key)) continue;
    if (key === "href" && !/^data:image\/(?:jpeg|png|gif|bmp|x-icon);base64,[a-z0-9+/=]+$/i.test(value))
      continue;
    if (/url\s*\(/i.test(String(value)) && !/^url\(#[\w-]+\)$/.test(value)) continue;
    const attr = ["preserveAspectRatio", "viewBox", "gradientUnits"].includes(key) ? key : key.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
    attrs += " " + attr + '="' + esc(value) + '"';
  }
  return "<" + type + attrs + ">" + serialize(props2.children) + "</" + type + ">";
}

// src/main/resources/archimate/canvas/geometry.js
function bendpointPositions(bendpoints, srcCenter, tgtCenter) {
  const n = bendpoints.length;
  return bendpoints.map((bp, i) => {
    const w = (i + 1) / (n + 1);
    return {
      x: (1 - w) * (srcCenter.x + bp.startX) + w * (tgtCenter.x + bp.endX),
      y: (1 - w) * (srcCenter.y + bp.startY) + w * (tgtCenter.y + bp.endY)
    };
  });
}
function rectAnchor(rect, toward) {
  const cx2 = rect.x + rect.width / 2;
  const cy2 = rect.y + rect.height / 2;
  const dx = toward.x - cx2;
  const dy = toward.y - cy2;
  if (dx === 0 && dy === 0) return { x: cx2, y: cy2 };
  const hw = rect.width / 2;
  const hh = rect.height / 2;
  const sx = dx !== 0 ? hw / Math.abs(dx) : Infinity;
  const sy = dy !== 0 ? hh / Math.abs(dy) : Infinity;
  const s = Math.min(sx, sy);
  if (s >= 1) return { x: cx2, y: cy2 };
  return { x: cx2 + dx * s, y: cy2 + dy * s };
}
function connectionPolyline(srcBounds, tgtBounds, bendpoints) {
  const srcCenter = { x: srcBounds.x + srcBounds.width / 2, y: srcBounds.y + srcBounds.height / 2 };
  const tgtCenter = { x: tgtBounds.x + tgtBounds.width / 2, y: tgtBounds.y + tgtBounds.height / 2 };
  if (srcBounds.x === tgtBounds.x && srcBounds.y === tgtBounds.y && srcBounds.width === tgtBounds.width && bendpoints.length === 0) {
    const r = { x: srcBounds.x + srcBounds.width, y: srcCenter.y };
    return [
      { x: r.x, y: r.y - 10 },
      { x: r.x + 30, y: r.y - 10 },
      { x: r.x + 30, y: r.y + 10 },
      { x: r.x, y: r.y + 10 }
    ];
  }
  const mids = bendpointPositions(bendpoints, srcCenter, tgtCenter);
  const start = rectAnchor(srcBounds, mids[0] ?? tgtCenter);
  const end = rectAnchor(tgtBounds, mids[mids.length - 1] ?? srcCenter);
  return [start, ...mids, end];
}
function polylineLength(points) {
  let len = 0;
  for (let i = 1; i < points.length; i++) len += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
  return len;
}
function pointAlong(points, t) {
  const total = polylineLength(points);
  let remaining = total * Math.min(1, Math.max(0, t));
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const seg = Math.hypot(b.x - a.x, b.y - a.y);
    if (remaining <= seg || i === points.length - 1) {
      const f = seg === 0 ? 0 : remaining / seg;
      return {
        point: { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f },
        angle: Math.atan2(b.y - a.y, b.x - a.x)
      };
    }
    remaining -= seg;
  }
  return { point: points[0] ?? { x: 0, y: 0 }, angle: 0 };
}
function parseFont(font) {
  if (font) {
    const parts = font.split("|");
    if (parts.length >= 4) {
      const sizePt = parseFloat(parts[2]) || 9;
      const style = parseInt(parts[3], 10) || 0;
      return {
        family: parts[1] || "Segoe UI",
        sizePx: Math.round(sizePt * 4 / 3),
        bold: (style & 1) !== 0,
        italic: (style & 2) !== 0
      };
    }
  }
  return { family: "Segoe UI", sizePx: 12, bold: false, italic: false };
}

// src/main/resources/archimate/canvas/figures/icons.js
function arc(x, y, w, h, start, extent) {
  const rx = w / 2;
  const ry = h / 2;
  const cx2 = x + rx;
  const cy2 = y + ry;
  const px = (a) => +(cx2 + rx * Math.cos(a * Math.PI / 180)).toFixed(2);
  const py = (a) => +(cy2 - ry * Math.sin(a * Math.PI / 180)).toFixed(2);
  const sweep = extent > 0 ? 0 : 1;
  if (Math.abs(extent) >= 360) {
    const mid = start + 180;
    return `M${px(start)} ${py(start)} A${rx} ${ry} 0 1 ${sweep} ${px(mid)} ${py(mid)} A${rx} ${ry} 0 1 ${sweep} ${px(start)} ${py(start)}`;
  }
  const large = Math.abs(extent) > 180 ? 1 : 0;
  const end = start + extent;
  return `M${px(start)} ${py(start)} A${rx} ${ry} 0 ${large} ${sweep} ${px(end)} ${py(end)}`;
}
function cogPoints(cx2, cy2, segments2, r2, r3) {
  const pts = [];
  const halfSeg = Math.PI / (2 * segments2);
  const delta = halfSeg / 4;
  for (let i = 0; i < segments2; i++) {
    const base = 2 * Math.PI * i / segments2;
    for (const [r, a] of [
      [r2, base - halfSeg],
      [r3, base - halfSeg + delta],
      [r3, base + halfSeg - delta],
      [r2, base + halfSeg]
    ]) {
      pts.push(`${Math.round(cx2 + r * Math.cos(a))},${Math.round(cy2 - r * Math.sin(a))}`);
    }
  }
  return pts.join(" ");
}
var deliverablePath = (() => {
  const w = 14;
  const curveHeight = 1.5;
  const curveY = 10 - curveHeight;
  return `M0 0 L0 ${curveY - 1} Q${w / 4} ${10 + curveHeight} ${w / 2 + 1} ${curveY} Q${w - w / 4} ${curveY - curveHeight - 1} ${w} ${curveY} L${w} 0 L-0.5 0`;
})();
var S = { fill: "none", stroke: "currentColor", strokeWidth: 1 };
var processIcon = {
  right: 18,
  top: 11,
  box: [0, -3, 14, 10],
  glyph: /* @__PURE__ */ hSvg("polygon", { ...S, points: "0,0 8,0 8,-3 14,2 8,7 8,4 0,4" })
};
var functionIcon = {
  right: 17,
  top: 19,
  box: [0, -14, 12, 14],
  glyph: /* @__PURE__ */ hSvg("polygon", { ...S, points: "0,0 0,-9 6,-14 12,-9 12,0 6,-6" })
};
var serviceIcon = {
  right: 21,
  top: 7,
  box: [0, 0, 16, 9],
  glyph: /* @__PURE__ */ hSvg("rect", { ...S, x: "0", y: "0", width: "16", height: "9", rx: "4", ry: "4" })
};
var eventIcon = {
  right: 20,
  top: 7,
  box: [-4, 0, 20, 9],
  glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: arc(-4, 0, 8, 9, 270, 180) }), /* @__PURE__ */ hSvg("path", { d: `${arc(8, 0, 8, 9, 270, 180)} M0 0 L12 0 M0 9 L12 9` }))
};
var interactionIcon = {
  right: 12,
  top: 6,
  box: [-5, -0.5, 13, 13],
  glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: `${arc(-5, 0, 10, 12, 90, 180)} L0 -0.5` }), /* @__PURE__ */ hSvg("path", { d: `${arc(-2, 0, 10, 12, -90, 180)} L3 12.5` }))
};
var collaborationIcon = {
  right: 18,
  top: 7,
  box: [0, 0, 14, 10],
  glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("ellipse", { cx: "9", cy: "5", rx: "5", ry: "5" }), /* @__PURE__ */ hSvg("ellipse", { cx: "5", cy: "5", rx: "5", ry: "5" }))
};
var interfaceIcon = {
  right: 14,
  top: 8,
  box: [-7, 0, 17, 10],
  glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("ellipse", { cx: "5", cy: "5", rx: "5", ry: "5" }), /* @__PURE__ */ hSvg("line", { x1: "0", y1: "5", x2: "-7", y2: "5" }))
};
var objectIcon = {
  right: 18,
  top: 6,
  box: [0, 0, 13, 10],
  glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "13", height: "10" }), /* @__PURE__ */ hSvg("line", { x1: "0", y1: "3", x2: "13", y2: "3" }))
};
var deliverableIcon = {
  right: 18,
  top: 6,
  box: [0, 0, 14, 11.5],
  glyph: /* @__PURE__ */ hSvg("path", { ...S, d: deliverablePath })
};
var goalCircles = /* @__PURE__ */ hSvg("g", { ...S, strokeWidth: 1.2 }, /* @__PURE__ */ hSvg("path", { d: arc(0, 0, 13, 13, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(2.5, 2.5, 8, 8, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(5, 5, 3, 3, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(6, 6, 1, 1, 0, 360) }));
var ARCHI_ICONS = {
  // ---- strategy
  Resource: {
    right: 20,
    top: 7,
    box: [0, 0, 17, 10],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "15", height: "10", rx: "1.5", ry: "1.5" }), /* @__PURE__ */ hSvg("rect", { x: "15", y: "3", width: "2", height: "4", rx: "0.5", ry: "0.5" }), /* @__PURE__ */ hSvg("path", { d: "M3 2 L3 8 M6 2 L6 8 M9 2 L9 8" }))
  },
  Capability: {
    right: 17,
    top: 5,
    box: [0, 0, 12, 12],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "8", y: "0", width: "4", height: "4" }), /* @__PURE__ */ hSvg("rect", { x: "4", y: "4", width: "4", height: "4" }), /* @__PURE__ */ hSvg("rect", { x: "8", y: "4", width: "4", height: "4" }), /* @__PURE__ */ hSvg("rect", { x: "0", y: "8", width: "4", height: "4" }), /* @__PURE__ */ hSvg("rect", { x: "4", y: "8", width: "4", height: "4" }), /* @__PURE__ */ hSvg("rect", { x: "8", y: "8", width: "4", height: "4" }))
  },
  CourseOfAction: {
    right: 17,
    top: 3,
    box: [-7.5, 0, 20.5, 22],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: "M-5.4 9 L0.6 10 L-2.4 15.2 Z", fill: "currentColor", stroke: "none" }), /* @__PURE__ */ hSvg("path", { d: arc(-7.5, 12, 10, 10, 90, 80), strokeWidth: 2 }), /* @__PURE__ */ hSvg("g", { strokeWidth: 1.2 }, /* @__PURE__ */ hSvg("path", { d: arc(0, 0, 13, 13, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(2.5, 2.5, 8, 8, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(5, 5, 3, 3, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(6, 6, 1, 1, 0, 360) })))
  },
  ValueStream: {
    right: 19,
    top: 7,
    box: [0, 0, 15, 10],
    glyph: /* @__PURE__ */ hSvg("polygon", { ...S, points: "0,0 10,0 15,5 10,10 0,10 5,5" })
  },
  // ---- business
  BusinessActor: {
    right: 11,
    top: 4,
    box: [-1, 0, 8, 17],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("ellipse", { cx: "3", cy: "3", rx: "3", ry: "3" }), /* @__PURE__ */ hSvg("path", { d: "M3 6 L3 12 M3 12 L-1 17 M3 12 L7 17 M-1 9 L7 9" }))
  },
  BusinessRole: {
    right: 18,
    top: 7,
    box: [0, 0, 15, 8],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: `${arc(0, 0, 5, 8, 90, 180)} L12 8 M2 0 L12 0` }), /* @__PURE__ */ hSvg("ellipse", { cx: "12.5", cy: "4", rx: "2.5", ry: "4" }))
  },
  BusinessCollaboration: collaborationIcon,
  BusinessInterface: interfaceIcon,
  BusinessProcess: processIcon,
  BusinessFunction: functionIcon,
  BusinessInteraction: interactionIcon,
  BusinessEvent: eventIcon,
  BusinessService: serviceIcon,
  BusinessObject: objectIcon,
  Contract: {
    right: 18,
    top: 6,
    box: [0, 0, 13, 10],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "13", height: "10" }), /* @__PURE__ */ hSvg("line", { x1: "0", y1: "3", x2: "13", y2: "3" }), /* @__PURE__ */ hSvg("line", { x1: "0", y1: "7", x2: "13", y2: "7" }))
  },
  Representation: {
    right: 18,
    top: 6,
    box: [0, 0, 14, 11.5],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: deliverablePath }), /* @__PURE__ */ hSvg("line", { x1: "0", y1: "3", x2: "14", y2: "3" }))
  },
  Product: {
    right: 18,
    top: 6,
    box: [0, 0, 13, 10],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "13", height: "10" }), /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "6", height: "3" }))
  },
  // ---- application
  ApplicationComponent: {
    right: 15,
    top: 19,
    box: [-3, -13, 13, 13],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: "M0 0 L0 -4 M0 -6 L0 -8 M0 -11 L0 -13 L10 -13 L10 0 L-0.5 0" }), /* @__PURE__ */ hSvg("rect", { x: "-3", y: "-11", width: "6", height: "2.5" }), /* @__PURE__ */ hSvg("rect", { x: "-3", y: "-6", width: "6", height: "2.5" }))
  },
  ApplicationCollaboration: collaborationIcon,
  ApplicationInterface: interfaceIcon,
  ApplicationFunction: functionIcon,
  ApplicationInteraction: interactionIcon,
  ApplicationProcess: processIcon,
  ApplicationEvent: eventIcon,
  ApplicationService: serviceIcon,
  DataObject: objectIcon,
  // ---- technology
  Node: {
    right: 18,
    top: 8,
    box: [-0.2, -3, 14.2, 14.2],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "11", height: "11" }), /* @__PURE__ */ hSvg("path", { d: "M-0.2 0 L3.2 -3 L14 -3 L14 8 L11 11.2 M11 0 L14 -3" }))
  },
  Device: {
    right: 16,
    top: 5,
    box: [-1, 0, 13, 12],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "11", height: "8", rx: "1.5", ry: "1.5" }), /* @__PURE__ */ hSvg("polygon", { points: "-1,12 2,8 9,8 12,12" }))
  },
  SystemSoftware: {
    right: 17,
    top: 8,
    box: [0, -2, 13, 13],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: arc(0, 0, 11, 11, 90, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(2, -2, 11, 11, -60, 210) }))
  },
  TechnologyCollaboration: collaborationIcon,
  TechnologyInterface: interfaceIcon,
  Path: {
    right: 20,
    top: 12,
    box: [-1, -5, 17, 10],
    glyph: /* @__PURE__ */ hSvg("g", { ...S, strokeWidth: 1.5 }, /* @__PURE__ */ hSvg("path", { d: "M2.5 0 L4.5 0 M6.5 0 L8.5 0 M10.5 0 L12.5 0" }), /* @__PURE__ */ hSvg("path", { d: "M4 -5 L-1 0 L4 5 M11 -5 L16 0 L11 5" }))
  },
  CommunicationNetwork: {
    right: 19,
    top: 14,
    box: [0, -8, 15, 13],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: arc(0, 0, 5, 5, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(2, -8, 5, 5, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(10, -8, 5, 5, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(8, 0, 5, 5, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: "M3 0 L4 -3 M11 0 L12 -3 M5 2.5 L8 2.5 M7 -5.5 L10 -5.5" }))
  },
  TechnologyFunction: functionIcon,
  TechnologyProcess: processIcon,
  TechnologyInteraction: interactionIcon,
  TechnologyEvent: eventIcon,
  TechnologyService: serviceIcon,
  Artifact: {
    right: 16,
    top: 6,
    box: [0, -0.5, 12, 15.5],
    glyph: /* @__PURE__ */ hSvg("path", { ...S, d: "M0 0 L7 0 L12 5 L12 15 L0 15 L0 -0.5 M7 0 L7 5 L12 5" })
  },
  // ---- physical
  Equipment: {
    right: 19,
    top: 17,
    box: [-3, -13, 18, 24],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("polygon", { points: cogPoints(5, 3, 8, 6, 8) }), /* @__PURE__ */ hSvg("path", { d: arc(5 - 3, 3 - 3, 6, 6, 0, 360) }), /* @__PURE__ */ hSvg("polygon", { points: cogPoints(10, -8, 6, 4, 5) }), /* @__PURE__ */ hSvg("path", { d: arc(10 - 2, -8 - 2, 4, 4, 0, 360) }))
  },
  Facility: {
    right: 20,
    top: 17,
    box: [0, -12, 15, 12],
    glyph: /* @__PURE__ */ hSvg(
      "polygon",
      {
        ...S,
        strokeWidth: 1.2,
        points: "0,0 15,0 15,-6 11,-3 11,-6 7,-3 7,-6 3,-3 3,-12 0,-12"
      }
    )
  },
  DistributionNetwork: {
    right: 20,
    top: 12,
    box: [-1, -5, 17, 10],
    glyph: /* @__PURE__ */ hSvg("g", { ...S, strokeWidth: 1.2 }, /* @__PURE__ */ hSvg("path", { d: "M1 -2 L14 -2 M1 2 L14 2" }), /* @__PURE__ */ hSvg("path", { d: "M4 -5 L-1 0 L4 5 M11 -5 L16 0 L11 5" }))
  },
  Material: {
    right: 12,
    top: 12,
    box: [-8, -7, 16, 14],
    glyph: /* @__PURE__ */ hSvg("g", { ...S, strokeWidth: 1.2 }, /* @__PURE__ */ hSvg("polygon", { points: "4,-7 -4,-7 -8,0 -5,7 4,7 8,0" }), /* @__PURE__ */ hSvg("path", { d: "M-2 -5 L-5.3 0.5 M-3.7 4.5 L3 4.5 M5 0.5 L2 -5" }))
  },
  // ---- motivation
  Stakeholder: {
    right: 21,
    top: 9,
    box: [0, 0, 15, 7],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: `${arc(0, 0, 8, 7, 90, 180)} L11 7 M3.5 0 L11 0` }), /* @__PURE__ */ hSvg("ellipse", { cx: "11.5", cy: "3.5", rx: "3.5", ry: "3.5" }))
  },
  Driver: {
    right: 21,
    top: 6,
    box: [-2, -2, 17, 17],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("g", { strokeWidth: 1.2 }, /* @__PURE__ */ hSvg("path", { d: arc(0, 0, 13, 13, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(5, 5, 3, 3, 0, 360) }), /* @__PURE__ */ hSvg("path", { d: arc(6, 6, 1, 1, 0, 360) })), /* @__PURE__ */ hSvg("path", { d: "M-2 6.5 L15 6.5 M6.5 -2 L6.5 15 M0.5 0.5 L12.5 12.5 M0.5 12.5 L12.5 0.5" }))
  },
  Assessment: {
    right: 15,
    top: 6,
    box: [-3, 0, 11, 12],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("ellipse", { cx: "4", cy: "4", rx: "4", ry: "4" }), /* @__PURE__ */ hSvg("line", { x1: "2", y1: "7", x2: "-3", y2: "12" }))
  },
  Goal: {
    right: 20,
    top: 6,
    box: [0, 0, 13, 13],
    glyph: goalCircles
  },
  Outcome: {
    right: 25,
    top: 9,
    box: [0, -5, 18, 18],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, goalCircles, /* @__PURE__ */ hSvg("path", { d: "M6 7 L15.5 -2.5 M13 0 L14 -5 M13 0 L18 -1" }))
  },
  Principle: {
    right: 20,
    top: 6,
    box: [0, 0, 12, 14],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "12", height: "14", rx: "2", ry: "2" }), /* @__PURE__ */ hSvg("path", { d: "M5.5 2 L5.5 9 M6.5 2 L6.5 9 M5.5 10.5 L5.5 12.5 M6.5 10.5 L6.5 12.5" }))
  },
  Requirement: {
    right: 19,
    top: 8,
    box: [-4, 0, 16, 9],
    glyph: /* @__PURE__ */ hSvg("polygon", { ...S, points: "0,0 12,0 8,9 -4,9" })
  },
  Constraint: {
    right: 19,
    top: 8,
    box: [-4, 0, 16, 9],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("polygon", { points: "0,0 12,0 8,9 -4,9" }), /* @__PURE__ */ hSvg("line", { x1: "4", y1: "0", x2: "0", y2: "9" }))
  },
  Meaning: {
    right: 18,
    top: 8,
    box: [0, 0, 12, 9],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: arc(0, 0, 8, 6, 60, 149) }), /* @__PURE__ */ hSvg("path", { d: arc(3, 0, 8, 6, -38, 157) }), /* @__PURE__ */ hSvg("path", { d: arc(0, 3, 6, 5, -41, -171) }), /* @__PURE__ */ hSvg("path", { d: arc(4, 2, 6, 6, 7, -136) }))
  },
  Value: {
    right: 20,
    top: 7,
    box: [0, 0, 14, 9],
    glyph: /* @__PURE__ */ hSvg("ellipse", { ...S, cx: "7", cy: "4.5", rx: "7", ry: "4.5" })
  },
  // ---- implementation & migration
  WorkPackage: {
    right: 18,
    top: 6,
    box: [0, 0, 15, 12],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("path", { d: `${arc(0, 0, 9, 9, 340, 295)} M4.5 9 L11 9` }), /* @__PURE__ */ hSvg("path", { d: "M11 6 L15 9 L11 12 Z", fill: "currentColor", stroke: "none" }))
  },
  Deliverable: deliverableIcon,
  ImplementationEvent: eventIcon,
  Plateau: {
    right: 21,
    top: 13,
    box: [0, -6, 16, 6],
    glyph: /* @__PURE__ */ hSvg("g", { ...S, strokeWidth: 2 }, /* @__PURE__ */ hSvg("path", { d: "M0 0 L12 0 M2 -3 L14 -3 M4 -6 L16 -6" }))
  },
  Gap: {
    right: 18,
    top: 6,
    box: [-2, 0, 17, 13],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("ellipse", { cx: "6.5", cy: "6.5", rx: "6.5", ry: "6.5" }), /* @__PURE__ */ hSvg("path", { d: "M-2 5 L15 5 M-2 8 L15 8" }))
  },
  // ---- other
  Location: {
    right: 9,
    top: 20,
    box: [-5, -15, 10, 15],
    glyph: /* @__PURE__ */ hSvg("path", { ...S, d: `${arc(-5, -15, 10, 10, -20, 220)} L0 0 Z` })
  },
  Grouping: {
    right: 18,
    top: 6,
    box: [0, 0, 13, 10],
    glyph: /* @__PURE__ */ hSvg("g", { ...S }, /* @__PURE__ */ hSvg("rect", { x: "0", y: "0", width: "6", height: "3" }), /* @__PURE__ */ hSvg("rect", { x: "0", y: "3", width: "13", height: "7" }))
  },
  Junction: {
    right: 15,
    top: 6,
    box: [0, 0, 12, 12],
    glyph: /* @__PURE__ */ hSvg("circle", { "data-junction-icon": "dot", cx: "6", cy: "6", r: "4", fill: "currentColor", stroke: "none" })
  }
};
function NodeIcon({ type, width: width2 }) {
  const def = ARCHI_ICONS[type];
  if (!def) return null;
  return /* @__PURE__ */ hSvg("g", { transform: `translate(${width2 - def.right}, ${def.top})`, style: { pointerEvents: "none" } }, def.glyph);
}

// src/main/resources/archimate/model/legend.js
var DEFAULT_LEGEND_OPTIONS = {
  displayElements: true,
  displayRelations: true,
  displaySpecializationElements: true,
  displaySpecializationRelations: true,
  rowsPerColumn: 15,
  widthOffset: 0,
  colorScheme: 1,
  sortMethod: 1
};
var ELEMENT_CATEGORY = {
  strategy: 0,
  business: 1,
  application: 2,
  technology: 3,
  physical: 4,
  motivation: 5,
  implementation_migration: 6,
  other: 10
};
function clampInteger(value, fallback, min, max) {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.trunc(value)));
}
function normalizeLegendOptions(options = {}) {
  return {
    displayElements: typeof options.displayElements === "boolean" ? options.displayElements : DEFAULT_LEGEND_OPTIONS.displayElements,
    displayRelations: typeof options.displayRelations === "boolean" ? options.displayRelations : DEFAULT_LEGEND_OPTIONS.displayRelations,
    displaySpecializationElements: typeof options.displaySpecializationElements === "boolean" ? options.displaySpecializationElements : DEFAULT_LEGEND_OPTIONS.displaySpecializationElements,
    displaySpecializationRelations: typeof options.displaySpecializationRelations === "boolean" ? options.displaySpecializationRelations : DEFAULT_LEGEND_OPTIONS.displaySpecializationRelations,
    rowsPerColumn: clampInteger(
      options.rowsPerColumn,
      DEFAULT_LEGEND_OPTIONS.rowsPerColumn,
      1,
      100
    ),
    widthOffset: clampInteger(options.widthOffset, DEFAULT_LEGEND_OPTIONS.widthOffset, -200, 200),
    colorScheme: clampInteger(
      options.colorScheme,
      DEFAULT_LEGEND_OPTIONS.colorScheme,
      0,
      2
    ),
    sortMethod: clampInteger(
      options.sortMethod,
      DEFAULT_LEGEND_OPTIONS.sortMethod,
      0,
      1
    )
  };
}
function isLegendNote(node) {
  return node?.nodeType === "note" && node.legendOptions !== void 0;
}
function coreColor(type) {
  return isElementType(type) ? ELEMENT_TYPE_MAP[type].fill : "#ffffff";
}
function conceptCategory(type) {
  return isElementType(type) ? ELEMENT_CATEGORY[ELEMENT_TYPE_MAP[type].layer] : 50;
}
function conceptLabel(type) {
  return isElementType(type) ? elementLabel(type) : `${relationshipLabel(type)} relation`;
}
function visibleFor(options, concept, specialized) {
  if (concept.kind === "element") {
    return specialized ? options.displaySpecializationElements : options.displayElements;
  }
  return specialized ? options.displaySpecializationRelations : options.displayRelations;
}
function deriveLegendEntries(state, legendId, preferences) {
  const note = state.nodes[legendId];
  if (!isLegendNote(note)) return [];
  const options = normalizeLegendOptions(note.legendOptions);
  const entries = /* @__PURE__ */ new Map();
  const reachableNodes = /* @__PURE__ */ new Set();
  const reachableConnections = /* @__PURE__ */ new Set();
  const visitConnection = (connectionId) => {
    if (reachableConnections.has(connectionId)) return;
    const connection = state.connections[connectionId];
    if (!connection || connection.viewId !== note.viewId) return;
    reachableConnections.add(connectionId);
    connection.sourceConnectionIds.forEach(visitConnection);
  };
  const visitNode = (nodeId) => {
    if (reachableNodes.has(nodeId)) return;
    const node = state.nodes[nodeId];
    if (!node || node.viewId !== note.viewId) return;
    reachableNodes.add(nodeId);
    node.childIds.forEach(visitNode);
    node.sourceConnectionIds.forEach(visitConnection);
  };
  state.views[note.viewId]?.childIds.forEach(visitNode);
  const addConcept = (concept) => {
    if (!concept) return;
    const profileId = concept.profileIds[0];
    const profile = profileId ? state.profiles[profileId] : void 0;
    const specialized = profile !== void 0;
    if (!visibleFor(options, concept, specialized)) return;
    const key = specialized ? `profile:${profile.id}` : `type:${concept.type}`;
    if (entries.has(key)) return;
    const builtInColor = coreColor(concept.type);
    const color2 = options.colorScheme === 0 ? void 0 : options.colorScheme === 2 && concept.kind === "element" ? preferences.userColors[concept.type] ?? builtInColor : builtInColor;
    entries.set(key, {
      key,
      kind: concept.kind,
      type: concept.type,
      ...profile ? {
        profileId: profile.id,
        label: profile.name,
        iconPath: profile.imagePath
      } : {
        label: preferences.labels[concept.type]?.trim() || conceptLabel(concept.type)
      },
      color: color2,
      category: conceptCategory(concept.type)
    });
  };
  for (const nodeId of reachableNodes) {
    const node = state.nodes[nodeId];
    if (node.nodeType !== "element") continue;
    addConcept(state.elements[node.elementId]);
  }
  for (const connectionId of reachableConnections) {
    const connection = state.connections[connectionId];
    if (!connection.relationshipId) continue;
    addConcept(state.relationships[connection.relationshipId]);
  }
  return [...entries.values()].sort((a, b) => {
    const bucketA = a.kind === "relationship" ? 50 : options.sortMethod === 0 ? 0 : a.category;
    const bucketB = b.kind === "relationship" ? 50 : options.sortMethod === 0 ? 0 : b.category;
    return bucketA - bucketB || a.label.localeCompare(b.label);
  });
}
function layoutLegendEntries(entries, input, measure2 = (label2) => label2.length * 7, fontHeight = 22) {
  const options = normalizeLegendOptions(input);
  if (entries.length === 0) return { entries: [], width: 0, height: 0, columns: 0 };
  const rowHeight = Math.max(22, fontHeight);
  const columns = Math.ceil(entries.length / options.rowsPerColumn);
  const columnWidths = Array.from({ length: columns }, (_, column) => {
    const labels = entries.slice(column * options.rowsPerColumn, (column + 1) * options.rowsPerColumn).map((entry) => measure2(entry.label));
    return Math.max(0, ...labels) + 31;
  });
  const columnX = [];
  let x = 5;
  for (let column = 0; column < columns; column++) {
    columnX.push(x);
    x += columnWidths[column] + (column < columns - 1 ? options.widthOffset : 0);
  }
  const laidOut = entries.map((entry, index) => {
    const column = Math.floor(index / options.rowsPerColumn);
    const row = index % options.rowsPerColumn;
    return { ...entry, column, row, x: columnX[column], y: 5 + row * rowHeight };
  });
  return {
    entries: laidOut,
    width: Math.ceil(x),
    height: Math.min(options.rowsPerColumn, entries.length) * rowHeight + 10,
    columns
  };
}

// src/main/resources/archimate/canvas/figures/LegendGlyph.js
var LEGEND_FILL_STRATEGY = {
  Resource: "closed",
  Capability: "closed",
  CourseOfAction: "custom",
  ValueStream: "closed",
  BusinessActor: "closed",
  BusinessRole: "custom",
  BusinessCollaboration: "closed",
  BusinessInterface: "closed",
  BusinessProcess: "closed",
  BusinessFunction: "closed",
  BusinessInteraction: "custom",
  BusinessEvent: "custom",
  BusinessService: "closed",
  BusinessObject: "closed",
  Contract: "closed",
  Representation: "custom",
  Product: "closed",
  ApplicationComponent: "custom",
  ApplicationCollaboration: "closed",
  ApplicationInterface: "closed",
  ApplicationFunction: "closed",
  ApplicationInteraction: "custom",
  ApplicationProcess: "closed",
  ApplicationEvent: "custom",
  ApplicationService: "closed",
  DataObject: "closed",
  Node: "custom",
  Device: "closed",
  SystemSoftware: "custom",
  TechnologyCollaboration: "closed",
  TechnologyInterface: "closed",
  Path: "none",
  CommunicationNetwork: "custom",
  TechnologyFunction: "closed",
  TechnologyProcess: "closed",
  TechnologyInteraction: "custom",
  TechnologyEvent: "custom",
  TechnologyService: "closed",
  Artifact: "custom",
  Equipment: "closed",
  Facility: "closed",
  DistributionNetwork: "custom",
  Material: "closed",
  Stakeholder: "custom",
  Driver: "custom",
  Assessment: "closed",
  Goal: "custom",
  Outcome: "custom",
  Principle: "closed",
  Requirement: "closed",
  Constraint: "closed",
  Meaning: "custom",
  Value: "closed",
  WorkPackage: "none",
  Deliverable: "custom",
  ImplementationEvent: "custom",
  Plateau: "none",
  Gap: "closed",
  Location: "closed",
  Grouping: "closed",
  Junction: "foreground"
};
function closedBackgroundArtwork(node, color2) {
  return Children.map(node, (child) => {
    if (!isValidElement(child)) return null;
    const element = child;
    const tag = typeof element.type === "string" ? element.type : void 0;
    const d = typeof element.props.d === "string" ? element.props.d : "";
    const closed = tag === "circle" || tag === "ellipse" || tag === "rect" || tag === "polygon" || tag === "path" && /z\s*$/i.test(d);
    if (closed) {
      return cloneElement(element, {
        fill: color2,
        stroke: "none",
        "data-legend-background-shape": "true"
      });
    }
    const nested = element.props.children;
    if (nested === void 0) return null;
    const children = closedBackgroundArtwork(nested, color2);
    return Children.count(children) > 0 ? cloneElement(element, { children }) : null;
  });
}
var BACKGROUND_PROPS = {
  stroke: "none",
  "data-legend-background-shape": "true"
};
function iconArc(x, y, width2, height, start, extent) {
  const rx = width2 / 2;
  const ry = height / 2;
  const cx2 = x + rx;
  const cy2 = y + ry;
  const point = (angle) => [
    +(cx2 + rx * Math.cos(angle * Math.PI / 180)).toFixed(2),
    +(cy2 - ry * Math.sin(angle * Math.PI / 180)).toFixed(2)
  ];
  const sweep = extent > 0 ? 0 : 1;
  const [startX, startY] = point(start);
  if (Math.abs(extent) >= 360) {
    const [midX, midY] = point(start + 180);
    return `M${startX} ${startY} A${rx} ${ry} 0 1 ${sweep} ${midX} ${midY} A${rx} ${ry} 0 1 ${sweep} ${startX} ${startY}`;
  }
  const [endX, endY] = point(start + extent);
  const large = Math.abs(extent) > 180 ? 1 : 0;
  return `M${startX} ${startY} A${rx} ${ry} 0 ${large} ${sweep} ${endX} ${endY}`;
}
function CustomBackgroundArtwork({ type, color: color2 }) {
  const props2 = { ...BACKGROUND_PROPS, fill: color2 };
  if (type === "CourseOfAction" || type === "Driver" || type === "Goal" || type === "Outcome") {
    return /* @__PURE__ */ hSvg("circle", { ...props2, cx: 6.5, cy: 6.5, r: 6.5, "data-legend-background-part": "outer-circle" });
  }
  if (type === "BusinessRole") {
    return /* @__PURE__ */ hSvg(Fragment, null, /* @__PURE__ */ hSvg("path", { ...props2, d: "M2.5 0 A2.5 4 0 0 0 2.5 8 L12 8 L12 0 L2 0 Z", "data-legend-background-part": "role-body" }), /* @__PURE__ */ hSvg("ellipse", { ...props2, cx: 12.5, cy: 4, rx: 2.5, ry: 4, "data-legend-background-part": "role-end" }));
  }
  if (type === "Stakeholder") {
    return /* @__PURE__ */ hSvg(Fragment, null, /* @__PURE__ */ hSvg("path", { ...props2, d: iconArc(0, 0, 8, 7, 90, 180), "data-legend-background-part": "stakeholder-arc" }), /* @__PURE__ */ hSvg("rect", { ...props2, x: 3, y: 0, width: 6, height: 7, "data-legend-background-part": "stakeholder-body" }), /* @__PURE__ */ hSvg("ellipse", { ...props2, cx: 11.5, cy: 3.5, rx: 3.5, ry: 3.5, "data-legend-background-part": "stakeholder-end" }));
  }
  if (type.endsWith("Interaction")) {
    return /* @__PURE__ */ hSvg(Fragment, null, /* @__PURE__ */ hSvg("path", { ...props2, d: "M0 0 A5 6 0 0 0 0 12 L0 -0.5 Z", "data-legend-background-part": "interaction-left" }), /* @__PURE__ */ hSvg("path", { ...props2, d: "M3 12 A5 6 0 0 0 3 0 L3 12.5 Z", "data-legend-background-part": "interaction-right" }));
  }
  if (type.endsWith("Event")) {
    return /* @__PURE__ */ hSvg("g", { "data-legend-background-part": "event-body" }, /* @__PURE__ */ hSvg("path", { ...props2, d: iconArc(8, 0, 8, 9, 270, 180) }), /* @__PURE__ */ hSvg("rect", { ...props2, x: 0, y: 0, width: 12, height: 9 }), /* @__PURE__ */ hSvg("path", { ...props2, d: iconArc(-4, 0, 8, 9, 270, 180) }));
  }
  if (type === "Representation" || type === "Deliverable") {
    return /* @__PURE__ */ hSvg(
      "path",
      {
        ...props2,
        d: "M0 0 L0 7.5 Q3.5 11.5 8 8.5 Q10.5 6 14 8.5 L14 0 L-0.5 0 Z",
        "data-legend-background-part": "deliverable-body"
      }
    );
  }
  if (type === "ApplicationComponent") {
    return /* @__PURE__ */ hSvg(Fragment, null, /* @__PURE__ */ hSvg("path", { ...props2, d: "M0 0 L0 -13 L10 -13 L10 0 Z", "data-legend-background-part": "component-body" }), /* @__PURE__ */ hSvg("rect", { ...props2, x: -3, y: -11, width: 6, height: 2.5, "data-legend-background-part": "component-tab-top" }), /* @__PURE__ */ hSvg("rect", { ...props2, x: -3, y: -6, width: 6, height: 2.5, "data-legend-background-part": "component-tab-bottom" }));
  }
  if (type === "Node") {
    return /* @__PURE__ */ hSvg(Fragment, null, /* @__PURE__ */ hSvg("rect", { ...props2, x: 0, y: 0, width: 11, height: 11, "data-legend-background-part": "node-front" }), /* @__PURE__ */ hSvg(
      "path",
      {
        ...props2,
        d: "M-0.2 0 L3.2 -3 L14 -3 L14 8 L11 11.2 Z",
        "data-legend-background-part": "node-depth"
      }
    ));
  }
  if (type === "SystemSoftware") {
    return /* @__PURE__ */ hSvg(Fragment, null, /* @__PURE__ */ hSvg("path", { ...props2, d: iconArc(0, 0, 11, 11, 90, 360), "data-legend-background-part": "software-disc" }), /* @__PURE__ */ hSvg("path", { ...props2, d: iconArc(2, -2, 11, 11, -60, 210), "data-legend-background-part": "software-overlay" }));
  }
  if (type === "CommunicationNetwork") {
    return /* @__PURE__ */ hSvg("g", { "data-legend-background-part": "communication-nodes" }, /* @__PURE__ */ hSvg("circle", { ...props2, cx: 2.5, cy: 2.5, r: 2.5 }), /* @__PURE__ */ hSvg("circle", { ...props2, cx: 4.5, cy: -5.5, r: 2.5 }), /* @__PURE__ */ hSvg("circle", { ...props2, cx: 12.5, cy: -5.5, r: 2.5 }), /* @__PURE__ */ hSvg("circle", { ...props2, cx: 10.5, cy: 2.5, r: 2.5 }));
  }
  if (type === "Artifact") {
    return /* @__PURE__ */ hSvg("path", { ...props2, d: "M0 0 L7 0 L12 5 L12 15 L0 15 Z", "data-legend-background-part": "artifact-body" });
  }
  if (type === "DistributionNetwork") {
    return /* @__PURE__ */ hSvg("path", { ...props2, d: "M1 -2 L14 -2 L16 1 L14 2 L0 2 L0 -2 Z", "data-legend-background-part": "distribution-body" });
  }
  if (type === "Meaning") {
    return /* @__PURE__ */ hSvg(Fragment, null, /* @__PURE__ */ hSvg("rect", { ...props2, x: 0.5, y: 1, width: 9.5, height: 6, "data-legend-background-part": "meaning-core" }), /* @__PURE__ */ hSvg("path", { ...props2, d: iconArc(0, 0, 8, 6, 60, 149) }), /* @__PURE__ */ hSvg("path", { ...props2, d: iconArc(3, 0, 8, 6, -38, 157) }), /* @__PURE__ */ hSvg("path", { ...props2, d: iconArc(0, 3, 6, 5, -41, -171) }), /* @__PURE__ */ hSvg("path", { ...props2, d: iconArc(4, 2, 6, 6, 7, -136) }));
  }
  return null;
}
function backgroundArtwork(type, glyph, color2, strategy) {
  if (strategy === "none" || strategy === "foreground") return null;
  if (strategy === "custom") return /* @__PURE__ */ hSvg(CustomBackgroundArtwork, { type, color: color2 });
  return closedBackgroundArtwork(glyph, color2);
}
function foregroundArtwork(type, glyph, backgroundColor) {
  if (type !== "Junction") return glyph;
  const color2 = backgroundColor ?? "currentColor";
  return /* @__PURE__ */ hSvg(
    "g",
    {
      "data-legend-junction-desktop": "true",
      fill: "none",
      stroke: color2,
      strokeWidth: 1
    },
    /* @__PURE__ */ hSvg("rect", { x: 2, y: 2, width: 2, height: 2 }),
    /* @__PURE__ */ hSvg("rect", { x: 2, y: 12, width: 2, height: 2 }),
    /* @__PURE__ */ hSvg("rect", { x: 14, y: 7, width: 2, height: 2 }),
    /* @__PURE__ */ hSvg("line", { x1: 4, y1: 4, x2: 6, y2: 6 }),
    /* @__PURE__ */ hSvg("line", { x1: 10, y1: 8, x2: 14, y2: 8 }),
    /* @__PURE__ */ hSvg("line", { x1: 4, y1: 12, x2: 6, y2: 10 }),
    /* @__PURE__ */ hSvg("circle", { cx: 8, cy: 8, r: 3, fill: color2, stroke: "none" })
  );
}
function LegendElementGlyph({
  type,
  backgroundColor,
  size = 18
}) {
  const definition = ARCHI_ICONS[type];
  if (!definition) return null;
  const fillStrategy = LEGEND_FILL_STRATEGY[type];
  const [x, y, width2, height] = type === "Junction" ? [2, 2, 14, 12] : definition.box;
  const padding = 1.5;
  return /* @__PURE__ */ hSvg(
    "svg",
    {
      "data-legend-element-glyph": type,
      "data-legend-background": backgroundColor,
      "data-legend-fill-strategy": fillStrategy,
      viewBox: `${x - padding} ${y - padding} ${width2 + padding * 2} ${height + padding * 2}`,
      width: size,
      height: size,
      color: "#000000",
      preserveAspectRatio: "xMidYMid meet",
      overflow: "visible"
    },
    backgroundColor && backgroundArtwork(type, definition.glyph, backgroundColor, fillStrategy),
    foregroundArtwork(type, definition.glyph, backgroundColor)
  );
}
var LINE_PROPS = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1,
  strokeLinecap: "square",
  strokeLinejoin: "miter"
};
function RelationshipLine({ d, dash }) {
  return /* @__PURE__ */ hSvg(
    "path",
    {
      "data-legend-relationship-line": "true",
      ...LINE_PROPS,
      d,
      strokeDasharray: dash
    }
  );
}
function LegendRelationshipGlyph({ type, size = 18 }) {
  const openArrow = /* @__PURE__ */ hSvg("path", { ...LINE_PROPS, d: "M8 0 L13 0 L13 5" });
  const filledArrow = /* @__PURE__ */ hSvg("path", { d: "M8 0 L13 0 L13 5 Z", fill: "currentColor", stroke: "currentColor", strokeWidth: 1 });
  let glyph;
  switch (type) {
    case "CompositionRelationship":
      glyph = /* @__PURE__ */ hSvg(Fragment, null, /* @__PURE__ */ hSvg("rect", { x: 0, y: 9, width: 4, height: 4, fill: "currentColor", stroke: "currentColor" }), /* @__PURE__ */ hSvg(RelationshipLine, { d: "M4 9 L13 0" }));
      break;
    case "AggregationRelationship":
      glyph = /* @__PURE__ */ hSvg(Fragment, null, /* @__PURE__ */ hSvg("rect", { x: 0, y: 9, width: 4, height: 4, fill: "none", stroke: "currentColor" }), /* @__PURE__ */ hSvg(RelationshipLine, { d: "M4 9 L13 0" }));
      break;
    case "AssignmentRelationship":
      glyph = /* @__PURE__ */ hSvg(Fragment, null, /* @__PURE__ */ hSvg(RelationshipLine, { d: "M0 13 L13 0" }), filledArrow, /* @__PURE__ */ hSvg("circle", { cx: 1.5, cy: 11.5, r: 2.5, fill: "currentColor" }));
      break;
    case "RealizationRelationship":
      glyph = /* @__PURE__ */ hSvg(Fragment, null, /* @__PURE__ */ hSvg(RelationshipLine, { d: "M0 13 L10 3", dash: "1.5 1.5" }), /* @__PURE__ */ hSvg("path", { ...LINE_PROPS, d: "M7 0 L13 0 L13 6 Z" }));
      break;
    case "ServingRelationship":
      glyph = /* @__PURE__ */ hSvg(Fragment, null, /* @__PURE__ */ hSvg(RelationshipLine, { d: "M0 13 L13 0" }), openArrow);
      break;
    case "AccessRelationship":
      glyph = /* @__PURE__ */ hSvg(Fragment, null, /* @__PURE__ */ hSvg(RelationshipLine, { d: "M0 13 L13 0", dash: "1.5 1.5" }), openArrow);
      break;
    case "InfluenceRelationship":
      glyph = /* @__PURE__ */ hSvg(Fragment, null, /* @__PURE__ */ hSvg(RelationshipLine, { d: "M0 13 L13 0", dash: "3 1.5" }), openArrow, /* @__PURE__ */ hSvg("path", { ...LINE_PROPS, d: "M9 8 L13 8 M11 6 L11 10" }));
      break;
    case "TriggeringRelationship":
      glyph = /* @__PURE__ */ hSvg(Fragment, null, /* @__PURE__ */ hSvg(RelationshipLine, { d: "M0 13 L13 0" }), filledArrow);
      break;
    case "FlowRelationship":
      glyph = /* @__PURE__ */ hSvg(Fragment, null, /* @__PURE__ */ hSvg(RelationshipLine, { d: "M0 13 L13 0", dash: "3 1.5" }), filledArrow);
      break;
    case "SpecializationRelationship":
      glyph = /* @__PURE__ */ hSvg(Fragment, null, /* @__PURE__ */ hSvg(RelationshipLine, { d: "M0 13 L10 3" }), /* @__PURE__ */ hSvg("path", { ...LINE_PROPS, d: "M7 0 L13 0 L13 6 Z" }));
      break;
    case "AssociationRelationship":
      glyph = /* @__PURE__ */ hSvg(RelationshipLine, { d: "M0 13 L13 0" });
      break;
  }
  return /* @__PURE__ */ hSvg(
    "svg",
    {
      "data-legend-relationship-glyph": type,
      viewBox: "-1 -1 16 16",
      width: size,
      height: size,
      color: "#000000",
      overflow: "visible",
      preserveAspectRatio: "xMidYMid meet"
    },
    glyph
  );
}

// src/main/resources/archimate/canvas/figures/LegendFigure.js
var assetDataUrl = (asset) => asset.url;
function LegendFigure({ model, node, preferences, font, color: color2 }) {
  const rowHeight = Math.max(22, font.sizePx * 1.2);
  const layout2 = layoutLegendEntries(
    deriveLegendEntries(model, node.id, preferences),
    node.legendOptions,
    (label2) => label2.length * font.sizePx * 0.56,
    rowHeight
  );
  const textStyle = {
    pointerEvents: "none",
    userSelect: "none"
  };
  return /* @__PURE__ */ hSvg("g", { "data-native-legend": "true", "aria-label": "Live legend" }, layout2.entries.map((entry) => {
    const iconY = entry.y + (rowHeight - 16) / 2;
    const profileAsset = entry.iconPath ? model.assets[entry.iconPath] : void 0;
    return /* @__PURE__ */ hSvg(
      "g",
      {
        key: entry.key,
        "data-legend-entry": entry.type,
        "data-profile-id": entry.profileId
      },
      profileAsset ? /* @__PURE__ */ hSvg(
        "image",
        {
          "data-profile-icon": "true",
          href: assetDataUrl(profileAsset),
          x: entry.x + 4,
          y: iconY,
          width: 16,
          height: 16,
          preserveAspectRatio: "xMidYMid meet"
        }
      ) : isElementType(entry.type) ? /* @__PURE__ */ hSvg("g", { transform: `translate(${entry.x + 3},${iconY - 1})` }, /* @__PURE__ */ hSvg(
        LegendElementGlyph,
        {
          type: entry.type,
          backgroundColor: entry.color
        }
      )) : /* @__PURE__ */ hSvg("g", { transform: `translate(${entry.x + 3},${iconY - 1})` }, /* @__PURE__ */ hSvg(LegendRelationshipGlyph, { type: entry.type })),
      /* @__PURE__ */ hSvg(
        "text",
        {
          x: entry.x + 26,
          y: entry.y + Math.max(0, (22 - font.sizePx * 1.2) / 2) + font.sizePx,
          fill: color2,
          fontFamily: `${font.family}, sans-serif`,
          fontSize: font.sizePx,
          fontWeight: font.bold ? 700 : 400,
          fontStyle: font.italic ? "italic" : "normal",
          opacity: (node.fontAlpha ?? 255) / 255,
          style: textStyle
        },
        entry.label
      )
    );
  }));
}

// src/main/resources/archimate/canvas/figures/NodeFigure.js
var DEFAULT_LINE = "#5c5c5c";
var ROUNDED_TYPES = /* @__PURE__ */ new Set([
  "Capability",
  "CourseOfAction",
  "ValueStream",
  "WorkPackage",
  "BusinessProcess",
  "BusinessFunction",
  "BusinessInteraction",
  "BusinessEvent",
  "BusinessService",
  "ApplicationFunction",
  "ApplicationInteraction",
  "ApplicationProcess",
  "ApplicationEvent",
  "ApplicationService",
  "TechnologyFunction",
  "TechnologyProcess",
  "TechnologyInteraction",
  "TechnologyEvent",
  "TechnologyService",
  "ImplementationEvent"
]);
var MOTIVATION_TYPES = /* @__PURE__ */ new Set([
  "Stakeholder",
  "Driver",
  "Assessment",
  "Goal",
  "Outcome",
  "Principle",
  "Requirement",
  "Constraint"
]);
var ALT_SHAPES = {
  BusinessObject: "banded",
  DataObject: "banded",
  Contract: "contract",
  Product: "product",
  Deliverable: "wavy",
  Representation: "wavy-lined",
  Artifact: "artifact",
  Node: "box3d",
  BusinessRole: "cylinder",
  Stakeholder: "cylinder",
  BusinessService: "capsule",
  ApplicationService: "capsule",
  TechnologyService: "capsule",
  BusinessEvent: "pennant",
  ApplicationEvent: "pennant",
  TechnologyEvent: "pennant",
  ImplementationEvent: "pennant",
  BusinessProcess: "arrow",
  ApplicationProcess: "arrow",
  TechnologyProcess: "arrow",
  BusinessFunction: "chevron-banner",
  ApplicationFunction: "chevron-banner",
  TechnologyFunction: "chevron-banner",
  BusinessInteraction: "lenses",
  ApplicationInteraction: "lenses",
  TechnologyInteraction: "lenses",
  BusinessCollaboration: "circles",
  ApplicationCollaboration: "circles",
  TechnologyCollaboration: "circles",
  BusinessInterface: "lollipop",
  ApplicationInterface: "lollipop",
  TechnologyInterface: "lollipop",
  Requirement: "parallelogram",
  Constraint: "parallelogram",
  Meaning: "cloud",
  Value: "ellipse",
  Location: "pin",
  Grouping: "grouping-tab",
  ApplicationComponent: "component"
};
function shapeFor(type, figureType) {
  if (type === "Junction") return "junction";
  if (figureType === 1) {
    const alt = ALT_SHAPES[type];
    if (alt) return alt;
  }
  if (type === "Grouping") return "grouping";
  if (MOTIVATION_TYPES.has(type)) return "octagon";
  if (ROUNDED_TYPES.has(type)) return "rounded";
  return "rect";
}
function shapePath(kind, w, h) {
  switch (kind) {
    case "octagon": {
      const c = 10;
      return /* @__PURE__ */ hSvg(
        "polygon",
        {
          points: `${c},0 ${w - c},0 ${w},${c} ${w},${h - c} ${w - c},${h} ${c},${h} 0,${h - c} 0,${c}`
        }
      );
    }
    case "wavy":
    case "wavy-lined":
      return /* @__PURE__ */ hSvg(
        "path",
        {
          d: `M0,0 H${w} V${h - 8} Q ${w * 0.75},${h - 16} ${w / 2},${h - 8} T 0,${h - 8} Z`
        }
      );
    case "cloud":
      return /* @__PURE__ */ hSvg(
        "path",
        {
          d: `M ${w * 0.2},${h * 0.85}
              A ${w * 0.18} ${h * 0.22} 0 0 1 ${w * 0.12},${h * 0.4}
              A ${w * 0.2} ${h * 0.25} 0 0 1 ${w * 0.45},${h * 0.2}
              A ${w * 0.22} ${h * 0.28} 0 0 1 ${w * 0.8},${h * 0.3}
              A ${w * 0.18} ${h * 0.22} 0 0 1 ${w * 0.85},${h * 0.75}
              A ${w * 0.16} ${h * 0.2} 0 0 1 ${w * 0.6},${h * 0.85} Z`
        }
      );
    case "ellipse":
      return /* @__PURE__ */ hSvg("ellipse", { cx: w / 2, cy: h / 2, rx: w / 2, ry: h / 2 });
    case "capsule":
      return /* @__PURE__ */ hSvg("rect", { width: w, height: h, rx: h / 2, ry: h / 2 });
    case "pennant":
      return /* @__PURE__ */ hSvg(
        "path",
        {
          d: `M${h * 0.4},0 H${w - h / 2} A${h / 2} ${h / 2} 0 0 1 ${w - h / 2},${h} H${h * 0.4} A${h * 0.55} ${h * 0.55} 0 0 0 ${h * 0.4},0 Z`
        }
      );
    case "arrow": {
      const a = Math.min(h / 2, 30);
      return /* @__PURE__ */ hSvg("path", { d: `M0,${h * 0.15} H${w - a} V0 L${w},${h / 2} L${w - a},${h} V${h * 0.85} H0 Z` });
    }
    case "chevron-banner": {
      const inset = Math.min(w * 0.15, 25);
      return /* @__PURE__ */ hSvg("polygon", { points: `0,${h * 0.15} ${w / 2},0 ${w},${h * 0.15} ${w},${h} ${w / 2},${h - inset} 0,${h}` });
    }
    case "parallelogram": {
      const s = Math.min(w * 0.15, 25);
      return /* @__PURE__ */ hSvg("polygon", { points: `${s},0 ${w},0 ${w - s},${h} 0,${h}` });
    }
    case "box3d": {
      const f = 14;
      return /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg("path", { d: `M0,${f} L${f},0 H${w} V${h - f} L${w - f},${h} H0 Z` }), /* @__PURE__ */ hSvg("path", { d: `M0,${f} H${w - f} V${h} M${w - f},${f} L${w},0`, fill: "none" }));
    }
    case "pin":
      return /* @__PURE__ */ hSvg(
        "path",
        {
          d: `M${w / 2},${h} C${w * 0.28},${h * 0.55} ${w * 0.22},${h * 0.45} ${w * 0.22},${h * 0.3} A${w * 0.28} ${h * 0.28} 0 1 1 ${w * 0.78},${h * 0.3} C${w * 0.78},${h * 0.45} ${w * 0.72},${h * 0.55} ${w / 2},${h} Z`
        }
      );
    default:
      return null;
  }
}
function NodeFigure({
  node,
  element,
  refView,
  width: w,
  height: h,
  c4ViewType,
  imageUrl,
  displayLabel,
  model,
  legendPreferences
}) {
  const font = node.fontStyle ? { family: node.fontStyle.family, sizePx: node.fontStyle.sizePt * (4 / 3), bold: node.fontStyle.bold, italic: node.fontStyle.italic } : parseFont(node.font);
  const alpha = (node.alpha ?? 255) / 255;
  const lineAlpha = (node.lineAlpha ?? 255) / 255;
  const defaultFillForLine = node.nodeType === "element" ? ELEMENT_TYPE_MAP[element?.type ?? "BusinessActor"].fill : node.nodeType === "group" ? "#d2d7dd" : node.nodeType === "ref" ? "#dcebeb" : "#ffffff";
  const derivedStroke = darken(node.fillColor ?? defaultFillForLine);
  const stroke = node.lineStyle === 3 ? "none" : node.derivedLineColor ?? true ? derivedStroke : node.lineColor ?? DEFAULT_LINE;
  const strokeWidth = node.lineWidth ?? 1;
  const strokeDasharray = node.lineStyle === 1 ? "6 4" : node.lineStyle === 2 ? "2 3" : void 0;
  const fontColor = node.fontColor ?? "#000000";
  const outline = { stroke, strokeOpacity: lineAlpha, strokeWidth, strokeDasharray };
  const gradientId = `gradient-${node.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
  const gradient = node.gradient ?? -1;
  const gradientVector = gradient === 0 ? { x1: "0%", y1: "0%", x2: "0%", y2: "115%" } : gradient === 1 ? { x1: "0%", y1: "0%", x2: "115%", y2: "0%" } : gradient === 2 ? { x1: "100%", y1: "0%", x2: "-15%", y2: "0%" } : { x1: "0%", y1: "100%", x2: "0%", y2: "-15%" };
  function gradientPaint(fill2) {
    return gradient >= 0 ? {
      fill: `url(#${gradientId})`,
      opacity: 1,
      definition: /* @__PURE__ */ hSvg("defs", null, /* @__PURE__ */ hSvg("linearGradient", { id: gradientId, ...gradientVector }, /* @__PURE__ */ hSvg("stop", { offset: "0%", stopColor: fill2, stopOpacity: alpha }), /* @__PURE__ */ hSvg("stop", { offset: "100%", stopColor: "#ffffff", stopOpacity: alpha })))
    } : { fill: fill2, opacity: alpha, definition: null };
  }
  const imageFigure = (() => {
    if (!imageUrl) return null;
    const position = node.imagePosition ?? (node.nodeType === "image" ? 9 : 2);
    if (position === 9) {
      return /* @__PURE__ */ hSvg("image", { href: imageUrl, x: 0, y: 0, width: w, height: h, preserveAspectRatio: "none" });
    }
    const size = Math.max(1, Math.min(48, w, h));
    const column = position % 3;
    const row = Math.floor(position / 3);
    const x = column === 0 ? 0 : column === 1 ? (w - size) / 2 : w - size;
    const y = row === 0 ? 0 : row === 1 ? (h - size) / 2 : h - size;
    return /* @__PURE__ */ hSvg("image", { href: imageUrl, x, y, width: size, height: size, preserveAspectRatio: "xMidYMid meet" });
  })();
  const labelStyle = (align2, vert2) => ({
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: align2 === "left" ? "flex-start" : align2 === "right" ? "flex-end" : "center",
    justifyContent: vert2 === "top" ? "flex-start" : vert2 === "bottom" ? "flex-end" : "center",
    textAlign: align2,
    fontFamily: font.family + ", sans-serif",
    fontSize: font.sizePx,
    fontWeight: font.bold ? 700 : 400,
    fontStyle: font.italic ? "italic" : "normal",
    color: fontColor,
    opacity: (node.fontAlpha ?? 255) / 255,
    overflow: "hidden",
    lineHeight: 1.25,
    wordBreak: "break-word",
    whiteSpace: "pre-wrap",
    pointerEvents: "none",
    boxSizing: "border-box",
    padding: "3px 4px"
  });
  const alignOf = (def2 = "center") => node.textAlignment === 1 ? "left" : node.textAlignment === 2 ? "center" : node.textAlignment === 4 ? "right" : def2;
  const vertOf = (def2 = "center") => node.textPosition === 0 ? "top" : node.textPosition === 1 ? "center" : node.textPosition === 2 ? "bottom" : def2;
  function label2(text, opts) {
    if (!text) return null;
    const inset = opts?.inset ?? 0;
    const horizontalInset = opts?.horizontalInset ?? inset;
    const rightInset = opts?.rightInset ?? horizontalInset;
    const verticalInset = opts?.verticalInset ?? inset;
    return /* @__PURE__ */ hSvg(
      "foreignObject",
      {
        x: horizontalInset,
        y: verticalInset,
        width: Math.max(0, w - horizontalInset - rightInset),
        height: Math.max(0, h - verticalInset * 2)
      },
      /* @__PURE__ */ hSvg("div", { style: labelStyle(opts?.align ?? alignOf(), opts?.vert ?? vertOf()) }, text)
    );
  }
  function icon(type2) {
    if (!ARCHI_ICONS[type2] || w < 40) return null;
    return /* @__PURE__ */ hSvg("g", { color: node.iconColor ?? stroke }, /* @__PURE__ */ hSvg(NodeIcon, { type: type2, width: w }));
  }
  if (node.nodeType === "image") return /* @__PURE__ */ hSvg("g", null, imageFigure);
  if (node.nodeType === "note") {
    const fill2 = node.fillColor ?? "#ffffff";
    const paint2 = gradientPaint(fill2);
    if (node.legendOptions && model && legendPreferences) {
      return /* @__PURE__ */ hSvg("g", null, paint2.definition, /* @__PURE__ */ hSvg(
        "rect",
        {
          width: w,
          height: h,
          fill: paint2.fill,
          fillOpacity: paint2.opacity,
          ...outline
        }
      ), /* @__PURE__ */ hSvg(
        LegendFigure,
        {
          model,
          node,
          preferences: legendPreferences,
          font,
          color: fontColor
        }
      ));
    }
    const border = node.borderType ?? 0;
    return /* @__PURE__ */ hSvg("g", null, paint2.definition, border === 0 ? /* @__PURE__ */ hSvg(
      "path",
      {
        d: `M0,0 H${w} V${h - 12} L${w - 12},${h} H0 Z`,
        fill: paint2.fill,
        fillOpacity: paint2.opacity,
        ...outline
      }
    ) : /* @__PURE__ */ hSvg(
      "rect",
      {
        width: w,
        height: h,
        fill: paint2.fill,
        fillOpacity: paint2.opacity,
        ...outline,
        stroke: border === 2 ? "none" : stroke
      }
    ), imageFigure, label2(displayLabel ?? node.content, { align: alignOf("left"), vert: vertOf("top") }));
  }
  if (node.nodeType === "group") {
    const fill2 = node.fillColor ?? "#d2d7dd";
    const paint2 = gradientPaint(fill2);
    const tabW = Math.min(w / 2, 120);
    const tabH = 18;
    if ((node.borderType ?? 0) === 1) {
      return /* @__PURE__ */ hSvg("g", null, paint2.definition, /* @__PURE__ */ hSvg("rect", { width: w, height: h, fill: paint2.fill, fillOpacity: paint2.opacity, ...outline }), imageFigure, label2(displayLabel ?? node.name, { vert: vertOf("top") }));
    }
    return /* @__PURE__ */ hSvg("g", null, paint2.definition, /* @__PURE__ */ hSvg(
      "path",
      {
        d: `M0,${tabH} V${h} H${w} V${tabH} H${tabW} M0,${tabH} V0 H${tabW} V${tabH} H0 Z`,
        fill: paint2.fill,
        fillOpacity: paint2.opacity,
        ...outline
      }
    ), imageFigure, /* @__PURE__ */ hSvg("foreignObject", { x: 0, y: 0, width: tabW, height: tabH }, /* @__PURE__ */ hSvg(
      "div",
      {
        style: {
          ...labelStyle(alignOf("left"), "center"),
          padding: "0 5px",
          whiteSpace: "nowrap",
          display: "block",
          lineHeight: `${tabH - 2}px`,
          textOverflow: "ellipsis"
        }
      },
      displayLabel ?? node.name
    )));
  }
  if (node.nodeType === "ref") {
    const fill2 = node.fillColor ?? "#dcebeb";
    const paint2 = gradientPaint(fill2);
    return /* @__PURE__ */ hSvg("g", null, paint2.definition, /* @__PURE__ */ hSvg("rect", { width: w, height: h, fill: paint2.fill, fillOpacity: paint2.opacity, ...outline }), imageFigure, /* @__PURE__ */ hSvg("g", { transform: `translate(${w - 20}, 3)`, color: stroke, style: { pointerEvents: "none" } }, /* @__PURE__ */ hSvg("g", { fill: "none", stroke: "currentColor", strokeWidth: "1.1" }, /* @__PURE__ */ hSvg("rect", { x: "3", y: "3", width: "4.5", height: "3.5" }), /* @__PURE__ */ hSvg("rect", { x: "8.5", y: "9", width: "4.5", height: "3.5" }), /* @__PURE__ */ hSvg("path", { d: "M5.2 6.5 V10.7 H8.5" }))), label2(displayLabel ?? refView?.name ?? ""));
  }
  const type = element?.type ?? "BusinessActor";
  const def = ELEMENT_TYPE_MAP[type];
  const figureType = node.nodeType === "element" ? node.figureType ?? 0 : 0;
  const kind = shapeFor(type, figureType);
  const fill = node.fillColor ?? def.fill;
  const paint = gradientPaint(fill);
  const common = {
    fill: paint.fill,
    fillOpacity: paint.opacity,
    ...outline
  };
  if (kind === "junction") {
    const r = Math.min(w, h) / 2;
    const or = element?.junctionType === "or";
    return /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg(
      "circle",
      {
        cx: w / 2,
        cy: h / 2,
        r,
        fill: or ? "#ffffff" : node.fillColor ?? "#000000",
        stroke: or ? node.fillColor ?? "#000000" : "none",
        strokeWidth: 1.5
      }
    ));
  }
  const line = { fill: "none", stroke, strokeOpacity: lineAlpha };
  let body;
  switch (kind) {
    case "rounded":
      body = /* @__PURE__ */ hSvg("rect", { width: w, height: h, rx: 10, ry: 10, ...common });
      break;
    case "banded":
    case "contract":
      body = /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg("rect", { width: w, height: h, ...common }), /* @__PURE__ */ hSvg("line", { x1: 0, y1: 16, x2: w, y2: 16, ...line }), kind === "contract" && /* @__PURE__ */ hSvg("line", { x1: 0, y1: h - 12, x2: w, y2: h - 12, ...line }));
      break;
    case "product":
      body = /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg("rect", { width: w, height: h, ...common }), /* @__PURE__ */ hSvg("path", { d: `M0,14 H${w / 2} V0`, ...line }));
      break;
    case "artifact": {
      const d = 14;
      body = /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg("path", { d: `M0,0 H${w - d} L${w},${d} V${h} H0 Z`, ...common }), /* @__PURE__ */ hSvg("path", { d: `M${w - d},0 V${d} H${w}`, ...line }));
      break;
    }
    case "grouping":
      body = /* @__PURE__ */ hSvg("rect", { width: w, height: h, ...common, strokeDasharray: "6 3" });
      break;
    case "grouping-tab":
      body = /* @__PURE__ */ hSvg(
        "path",
        {
          d: `M0,18 V0 H${Math.min(w / 2, 120)} V18 M0,18 V${h} H${w} V18`,
          ...common,
          strokeDasharray: "6 3"
        }
      );
      break;
    case "cylinder": {
      const rx = Math.min(h / 3, 20);
      body = /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg(
        "path",
        {
          d: `M${rx},0 H${w - rx} A${rx} ${h / 2} 0 0 1 ${w - rx},${h} H${rx} A${rx} ${h / 2} 0 0 1 ${rx},0 Z`,
          ...common
        }
      ), /* @__PURE__ */ hSvg("path", { d: `M${w - rx},0 A${rx} ${h / 2} 0 0 0 ${w - rx},${h}`, ...line }));
      break;
    }
    case "lenses": {
      const lw = w / 2 - 2;
      body = /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg("path", { d: `M${w / 2 - 2},0 A${lw} ${h / 2} 0 0 0 ${w / 2 - 2},${h} Z`, ...common }), /* @__PURE__ */ hSvg("path", { d: `M${w / 2 + 2},${h} A${lw} ${h / 2} 0 0 0 ${w / 2 + 2},0 Z`, ...common }));
      break;
    }
    case "circles": {
      const r = Math.min(w / 3.2, h / 2.2);
      body = /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg("ellipse", { cx: w / 2 - r / 2, cy: h / 2, rx: r, ry: r, ...common }), /* @__PURE__ */ hSvg("ellipse", { cx: w / 2 + r / 2, cy: h / 2, rx: r, ry: r, ...common }));
      break;
    }
    case "lollipop": {
      const r = Math.min(w / 4, h / 3);
      body = /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg("line", { x1: 0, y1: h / 2, x2: w - 2 * r, y2: h / 2, ...line }), /* @__PURE__ */ hSvg("ellipse", { cx: w - r, cy: h / 2, rx: r, ry: r, ...common }));
      break;
    }
    case "component": {
      const tabW = Math.min(24, w / 3);
      const bodyX = tabW / 2;
      body = /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg(
        "rect",
        {
          "data-figure-part": "component-body",
          x: bodyX,
          y: 0,
          width: w - bodyX,
          height: h,
          ...common
        }
      ), /* @__PURE__ */ hSvg("rect", { x: 0, y: 8, width: tabW, height: 6, ...common }), /* @__PURE__ */ hSvg("rect", { x: 0, y: 20, width: tabW, height: 6, ...common }));
      break;
    }
    case "octagon":
    case "wavy":
    case "wavy-lined":
    case "cloud":
    case "ellipse":
    case "capsule":
    case "pennant":
    case "arrow":
    case "chevron-banner":
    case "parallelogram":
    case "box3d":
    case "pin":
      body = /* @__PURE__ */ hSvg("g", { ...common }, shapePath(kind, w, h), kind === "wavy-lined" && /* @__PURE__ */ hSvg("line", { x1: 0, y1: 14, x2: w, y2: 14, ...line }));
      break;
    default:
      body = /* @__PURE__ */ hSvg("rect", { width: w, height: h, ...common });
  }
  const notationAllowsIcon = figureType !== 1 || !ALT_SHAPES[type];
  const showIcon = notationAllowsIcon && node.iconVisible !== 2 && (node.iconVisible === 1 || !imageUrl);
  const figureIcon = showIcon && icon(type);
  const iconBounds = ARCHI_ICONS[type];
  const align = alignOf();
  const vert = vertOf();
  const iconInset = figureIcon && vert === "top" ? Math.max(0, Math.ceil(iconBounds.right - iconBounds.box[0] - 2)) : 0;
  return /* @__PURE__ */ hSvg("g", null, paint.definition, body, imageFigure, figureIcon, label2(displayLabel ?? element?.name ?? "", {
    horizontalInset: align === "center" ? iconInset : 0,
    rightInset: iconInset
  }));
}
function darken(color2) {
  const match = /^#([0-9a-f]{6})$/i.exec(color2);
  if (!match) return DEFAULT_LINE;
  const value = Number.parseInt(match[1], 16);
  const channel = (shift) => Math.max(0, Math.floor((value >> shift & 255) * 0.7));
  return `#${[channel(16), channel(8), channel(0)].map((part) => part.toString(16).padStart(2, "0")).join("")}`;
}

// src/main/resources/archimate/canvas/edges.js
function deg(rad) {
  return rad * 180 / Math.PI;
}
function Triangle({ p, angle, color: color2, hollow, size = 10 }) {
  return /* @__PURE__ */ hSvg(
    "path",
    {
      d: `M0,0 L${-size},${size * 0.45} L${-size},${-size * 0.45} Z`,
      transform: `translate(${p.x},${p.y}) rotate(${deg(angle)})`,
      fill: hollow ? "#ffffff" : color2,
      stroke: color2,
      strokeWidth: 1.2
    }
  );
}
function OpenArrow({ p, angle, color: color2, size = 9 }) {
  return /* @__PURE__ */ hSvg(
    "path",
    {
      d: `M${-size},${size * 0.5} L0,0 L${-size},${-size * 0.5}`,
      transform: `translate(${p.x},${p.y}) rotate(${deg(angle)})`,
      fill: "none",
      stroke: color2,
      strokeWidth: 1.2
    }
  );
}
function Diamond({ p, angle, color: color2, hollow }) {
  const l = 14;
  const hw = 4.5;
  return /* @__PURE__ */ hSvg(
    "path",
    {
      d: `M0,0 L${l / 2},${hw} L${l},0 L${l / 2},${-hw} Z`,
      transform: `translate(${p.x},${p.y}) rotate(${deg(angle)})`,
      fill: hollow ? "#ffffff" : color2,
      stroke: color2,
      strokeWidth: 1.2
    }
  );
}
function endAngles(points) {
  const n = points.length;
  const startAngle = Math.atan2(points[1].y - points[0].y, points[1].x - points[0].x);
  const endAngle = Math.atan2(points[n - 1].y - points[n - 2].y, points[n - 1].x - points[n - 2].x);
  return { start: points[0], end: points[n - 1], startAngle, endAngle };
}
function styleFor(rel) {
  const type = rel?.type;
  switch (type) {
    case "CompositionRelationship":
      return {
        decorations: (pts, c) => {
          const { start, startAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(Diamond, { p: start, angle: startAngle, color: c });
        }
      };
    case "AggregationRelationship":
      return {
        decorations: (pts, c) => {
          const { start, startAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(Diamond, { p: start, angle: startAngle, color: c, hollow: true });
        }
      };
    case "AssignmentRelationship":
      return {
        decorations: (pts, c) => {
          const { start, end, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg("g", null, /* @__PURE__ */ hSvg("circle", { cx: start.x, cy: start.y, r: 3, fill: c }), /* @__PURE__ */ hSvg(Triangle, { p: end, angle: endAngle, color: c, size: 9 }));
        }
      };
    case "RealizationRelationship":
      return {
        dash: "2 3",
        decorations: (pts, c) => {
          const { end, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(Triangle, { p: end, angle: endAngle, color: c, hollow: true });
        }
      };
    case "SpecializationRelationship":
      return {
        decorations: (pts, c) => {
          const { end, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(Triangle, { p: end, angle: endAngle, color: c, hollow: true });
        }
      };
    case "ServingRelationship":
      return {
        decorations: (pts, c) => {
          const { end, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(OpenArrow, { p: end, angle: endAngle, color: c });
        }
      };
    case "AccessRelationship": {
      const accessType2 = rel?.accessType ?? 0;
      return {
        dash: "2 3",
        decorations: (pts, c) => {
          const { start, end, startAngle, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg("g", null, (accessType2 === 0 || accessType2 === 3) && /* @__PURE__ */ hSvg(OpenArrow, { p: end, angle: endAngle, color: c, size: 7 }), (accessType2 === 1 || accessType2 === 3) && /* @__PURE__ */ hSvg(OpenArrow, { p: start, angle: startAngle + Math.PI, color: c, size: 7 }));
        }
      };
    }
    case "InfluenceRelationship":
      return {
        dash: "6 4",
        decorations: (pts, c) => {
          const { end, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(OpenArrow, { p: end, angle: endAngle, color: c });
        }
      };
    case "TriggeringRelationship":
      return {
        decorations: (pts, c) => {
          const { end, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(Triangle, { p: end, angle: endAngle, color: c, size: 9 });
        }
      };
    case "FlowRelationship":
      return {
        dash: "6 4",
        decorations: (pts, c) => {
          const { end, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(Triangle, { p: end, angle: endAngle, color: c, size: 9 });
        }
      };
    case "AssociationRelationship":
      return {
        decorations: (pts, c) => {
          if (!rel?.directed) return null;
          const { end, endAngle } = endAngles(pts);
          return /* @__PURE__ */ hSvg(
            "path",
            {
              d: `M-9,-4.5 L0,0`,
              transform: `translate(${end.x},${end.y}) rotate(${deg(endAngle)})`,
              fill: "none",
              stroke: c,
              strokeWidth: 1.2
            }
          );
        }
      };
    default:
      return { decorations: () => null };
  }
}
function plainStyleFor(connectionType) {
  const dash = (connectionType & PLAIN_CONNECTION_TYPE.DASHED) !== 0 ? "4" : (connectionType & PLAIN_CONNECTION_TYPE.DOTTED) !== 0 ? "1 4" : void 0;
  return {
    dash,
    decorations: (points, color2) => {
      const { start, end, startAngle, endAngle } = endAngles(points);
      let source = null;
      let target = null;
      if ((connectionType & PLAIN_CONNECTION_TYPE.SOURCE_FILLED) !== 0) {
        source = /* @__PURE__ */ hSvg(Triangle, { p: start, angle: startAngle + Math.PI, color: color2 });
      } else if ((connectionType & PLAIN_CONNECTION_TYPE.SOURCE_OPEN) !== 0) {
        source = /* @__PURE__ */ hSvg(OpenArrow, { p: start, angle: startAngle + Math.PI, color: color2 });
      } else if ((connectionType & PLAIN_CONNECTION_TYPE.SOURCE_HOLLOW) !== 0) {
        source = /* @__PURE__ */ hSvg(Triangle, { p: start, angle: startAngle + Math.PI, color: color2, hollow: true });
      }
      if ((connectionType & PLAIN_CONNECTION_TYPE.TARGET_FILLED) !== 0) {
        target = /* @__PURE__ */ hSvg(Triangle, { p: end, angle: endAngle, color: color2 });
      } else if ((connectionType & PLAIN_CONNECTION_TYPE.TARGET_OPEN) !== 0) {
        target = /* @__PURE__ */ hSvg(OpenArrow, { p: end, angle: endAngle, color: color2 });
      } else if ((connectionType & PLAIN_CONNECTION_TYPE.TARGET_HOLLOW) !== 0) {
        target = /* @__PURE__ */ hSvg(Triangle, { p: end, angle: endAngle, color: color2, hollow: true });
      }
      const sourceMarker = source ? (connectionType & PLAIN_CONNECTION_TYPE.SOURCE_FILLED) !== 0 ? "source-filled" : (connectionType & PLAIN_CONNECTION_TYPE.SOURCE_OPEN) !== 0 ? "source-open" : "source-hollow" : void 0;
      const targetMarker = target ? (connectionType & PLAIN_CONNECTION_TYPE.TARGET_FILLED) !== 0 ? "target-filled" : (connectionType & PLAIN_CONNECTION_TYPE.TARGET_OPEN) !== 0 ? "target-open" : "target-hollow" : void 0;
      return /* @__PURE__ */ hSvg("g", null, source && /* @__PURE__ */ hSvg("g", { "data-plain-arrow": sourceMarker }, source), target && /* @__PURE__ */ hSvg("g", { "data-plain-arrow": targetMarker }, target));
    }
  };
}
function appearanceDash(lineStyle, nativeDash) {
  if (lineStyle === 0) return void 0;
  if (lineStyle === 1) return "6 4";
  if (lineStyle === 2) return "2 3";
  return nativeDash;
}

// src/main/archimate/index.js
var values2 = Object.values;
var color = (s, def) => /^#[0-9a-f]{3,8}$/i.test(s) ? s : def;
function resolveTitle(model, n, fallback) {
  return n.labelExpression ? evaluateLabelExpression(model, n.id, n.labelExpression).text : fallback;
}
function fixedNodes(nodes) {
  const lookup = new Map(nodes.map((n) => [n.id, n]));
  return nodes.map((n) => {
    const { x = 0, y = 0, width: width2 = 120, height = 55 } = n.bounds || {};
    let dx = 0, dy = 0;
    for (let p = lookup.get(n.parent); p; p = lookup.get(p.parent)) {
      dx += p.bounds?.x || 0;
      dy += p.bounds?.y || 0;
    }
    return { ...n, x: x + dx, y: y + dy, w: width2, h: height };
  });
}
function measure(n) {
  const isDot = n.elementType === "Junction";
  const w = isDot ? 18 : Math.max(n.bounds?.width || 0, 162);
  const lines = n.title.split(/\r\n?|\n/).reduce((total, line) => total + Math.max(1, wrap(line, w - 24).length), 0);
  const h = isDot ? 18 : Math.max(n.bounds?.height || 0, 68, lines * 17 + 26);
  return { ...n, w, h };
}
function diagram(model, request = {}) {
  let view = typeof request === "string" ? { view: request } : request;
  let saved = view.view ? findView(model, view.view) : null;
  const seen = /* @__PURE__ */ new Set(), requested = saved;
  while (saved && !isDiagram(model, saved)) {
    if (seen.has(saved.id)) throw Error("R\xE9f\xE9rence circulaire de vue : " + saved.id);
    seen.add(saved.id);
    view = { ...saved, ...view, view: saved.view };
    saved = view.view ? findView(model, view.view) : null;
  }
  if (view.layout != null && !["native", "auto"].includes(view.layout)) throw Error("Placement invalide");
  if (view.showNestedRelationships != null && typeof view.showNestedRelationships !== "boolean")
    throw Error("showNestedRelationships attend un bool\xE9en");
  const fixed = !!saved && view.layout !== "auto";
  const direction = view.direction || "TB", routing = fixed ? "native" : view.routing || "ortho";
  const selection = saved ? {
    nodes: values2(model.nodes).filter((n) => n.viewId === saved.id).map((n) => ({ ...n, parent: n.parentId === saved.id ? void 0 : n.parentId })),
    edges: values2(model.connections).filter((e) => e.viewId === saved.id).map((e) => ({
      ...e,
      from: e.sourceId,
      to: e.targetId,
      relations: e.relationshipId ? [e.relationshipId] : []
    })),
    issues: []
  } : select(model, view);
  const issues = [...model.issues, ...selection.issues];
  if (!["TB", "LR"].includes(direction) || !["ortho", "spline", "native"].includes(routing))
    throw Error("Direction ou routage invalide");
  const nodes = selection.nodes.map((n) => {
    const element = model.elements[n.elementId], ref = model.views[n.refViewId];
    const title = resolveTitle(
      model,
      n,
      element?.name || ref?.name || n.name || n.content || n.elementId || ""
    );
    return { ...n, title, elementType: element?.type };
  });
  const byId2 = new Map(nodes.map((n) => [n.id, n]));
  for (const n of nodes) {
    const chain = /* @__PURE__ */ new Set([n.id]);
    for (let p = n.parent; p; p = byId2.get(p)?.parent) {
      if (chain.has(p) || !byId2.has(p)) {
        issues.push({ severity: "error", id: n.id, message: "Hi\xE9rarchie invalide" });
        delete n.parent;
        break;
      }
      chain.add(p);
    }
    if (n.parent) byId2.get(n.parent).group = true;
  }
  const targeted = new Set(selection.edges.flatMap((e) => [e.from, e.to]));
  const visibleEdges = view.showNestedRelationships ? selection.edges : selection.edges.filter((e) => {
    const type = model.relationships[e.relationshipId]?.type;
    const nested = byId2.get(e.to)?.parent === e.from;
    return !nested || targeted.has(e.id) || type !== "AggregationRelationship" && type !== "CompositionRelationship";
  });
  const edges = visibleEdges.map((e) => {
    const r = model.relationships[e.relationshipId];
    const title = resolveTitle(model, e, e.label ?? (r?.name || e.name || ""));
    return { ...e, label: e.nameVisible === false ? "" : [title, r?.strength].filter(Boolean).join(" ") };
  });
  const base = edges.filter((e) => byId2.has(e.from) && byId2.has(e.to));
  const placed = fixed ? { nodes: fixedNodes(nodes), edges: [] } : layout({ nodes, edges: base, direction, routing }, { measure });
  const map = new Map(placed.nodes.map((n) => [n.id, n]));
  const routes = new Map(placed.edges.map((e) => [e.id, e]));
  function anchor(id) {
    const n = map.get(id);
    if (n) return { x: n.x, y: n.y, width: n.w, height: n.h };
    const link = routes.get(id);
    if (link) return { ...pointAlong(link.points, 0.5).point, width: 0, height: 0 };
  }
  for (let changed = true; changed; ) {
    changed = false;
    for (const e of edges)
      if (!routes.has(e.id)) {
        const a = anchor(e.from), b = anchor(e.to);
        if (!a || !b) continue;
        let points;
        if (!fixed || saved.connectionRouterType === 2 && !e.bendpoints?.length) {
          const endpoint = (id, rect) => map.get(id) || { id, ...rect, w: 0, h: 0 };
          const boxes = placed.nodes.map((n) => ({
            id: n.id,
            x: n.x - 6,
            y: n.y - 6,
            w: n.w + 12,
            h: n.group ? 36 : n.h + 12
          }));
          points = route(
            endpoint(e.from, a),
            endpoint(e.to, b),
            boxes,
            [...routes.values()].flatMap((r) => segments(r.points)),
            direction === "LR",
            [0, 0]
          );
          if (!points) issues.push({ severity: "warning", id: e.id, message: "Trac\xE9 de secours" });
        }
        points ??= connectionPolyline(a, b, fixed ? e.bendpoints || [] : []);
        if (!fixed && routing === "ortho" && points.length === 2 && points[0].x !== points[1].x && points[0].y !== points[1].y)
          points.splice(1, 0, { x: points[0].x, y: points[1].y });
        routes.set(e.id, { ...e, points });
        changed = true;
      }
  }
  const blocks = placed.nodes.map((n) => n.group ? { ...n, h: 24 } : n);
  const tracks = [...routes.values()].flatMap((e) => segments(e.points));
  for (const e of edges) {
    const link = routes.get(e.id);
    if (!link) {
      issues.push({ id: e.id, severity: "error", message: "Connexion non r\xE9solue" });
      continue;
    }
    if (fixed && link.label) {
      const { point: p } = pointAlong(
        link.points,
        link.textPosition === 0 ? 0.15 : link.textPosition === 2 ? 0.85 : 0.5
      );
      const lines = String(link.label).split(/\r?\n/), size = Math.max(6, Math.round((link.fontStyle?.sizePt || 9) * 4 / 3));
      const w2 = Math.max(...lines.map(width)) * size / 15 + 12, h2 = lines.length * size * 1.25 + 6;
      link.caption = { x: p.x - w2 / 2, y: p.y - h2 / 2, w: w2, h: h2, size, lines };
    } else if (!link.caption) link.caption = caption(link, blocks, tracks);
  }
  const bounds = placed.nodes.concat(tracks, [...routes.values()].map((e) => e.caption).filter(Boolean));
  const min = (k) => bounds.length ? Math.min(...bounds.map((b) => b[k])) - 22 : 0;
  const x = min("x"), y = min("y");
  const w = Math.max(x + 40, ...bounds.map((b) => b.x + b.w)) - x + 22, h = Math.max(y + 40, ...bounds.map((b) => b.y + b.h)) - y + 22;
  const depth = (n) => {
    let count = 0;
    while (n.parent) {
      n = map.get(n.parent);
      count++;
    }
    return count;
  };
  return {
    model,
    issues,
    title: view.title || requested?.name || saved?.name || model.info.name || "ArchiMate",
    viewId: requested?.id,
    nodes: placed.nodes.sort((a, b) => depth(a) - depth(b)),
    edges: [...routes.values()],
    x,
    y,
    w,
    h,
    routing
  };
}
function viewsFor(model, id) {
  const result = [];
  for (const v of values2(model.views)) {
    let diagram2 = v;
    const seen = /* @__PURE__ */ new Set();
    try {
      while (!isDiagram(model, diagram2) && diagram2.view) {
        if (seen.has(diagram2.id)) throw Error("Cycle");
        seen.add(diagram2.id);
        diagram2 = findView(model, diagram2.view);
      }
      const matches = isDiagram(model, diagram2) ? values2(model.nodes).some((n) => n.elementId === id && n.viewId === diagram2.id) || values2(model.connections).some((e) => e.relationshipId === id && e.viewId === diagram2.id) : contains(select(model, diagram2), id);
      if (matches) result.push({ id: v.id, name: v.name || v.title || v.id });
    } catch {
    }
  }
  return result;
}
function contains(selection, id) {
  return selection.nodes.some((n) => n.elementId === id) || selection.edges.some((e) => e.relations.includes(id));
}
function computeView(input, view) {
  return diagram(normalize(input), view);
}
function toSVG(g) {
  const m = g.model;
  let svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + g.w + '" height="' + g.h + '" viewBox="' + [g.x, g.y, g.w, g.h].join(" ") + '" aria-label="' + esc(g.title) + '" font-family="Arial,sans-serif">';
  svg += '<rect x="' + g.x + '" y="' + g.y + '" width="' + g.w + '" height="' + g.h + '" fill="white"/>';
  for (const n of g.nodes) {
    const element = m.elements[n.elementId];
    const img = n.imagePath || m.profiles[element?.profileIds?.[0]]?.imagePath;
    const node = { ...n, textPosition: n.textPosition ?? (n.group && g.routing !== "native" ? 0 : void 0) };
    if (n.group && g.routing !== "native") {
      node.borderType = 1;
      node.alpha ??= 90;
    }
    const figure = element && !Object.hasOwn(catalog.elements, element.type) ? { ...element, type: "Grouping" } : element;
    const tree = NodeFigure({
      node,
      element: figure,
      refView: m.views[n.refViewId],
      displayLabel: n.title,
      width: n.w,
      height: n.h,
      model: m,
      legendPreferences: { labels: {}, userColors: {} },
      imageUrl: m.assets[img]?.url
    });
    svg += '<g data-node="' + esc(n.id) + '" transform="translate(' + Number(n.x) + " " + Number(n.y) + ')"><title>' + esc(n.title) + "</title>" + serialize(tree) + "</g>";
  }
  for (const e of g.edges) {
    const rel = m.relationships[e.relationshipId], style = rel ? styleFor(rel) : plainStyleFor(e.connectionType || 0);
    const dash = appearanceDash(e.lineStyle, style.dash), stroke = color(e.lineColor, "#39495a");
    svg += '<g data-edge="' + esc(e.id) + '" data-relations="' + esc(JSON.stringify(e.relations)) + '"><path fill="none" stroke="' + stroke + '" stroke-width="' + (Number(e.lineWidth) || 1.4) + '" ' + (dash ? 'stroke-dasharray="' + dash + '" ' : "") + 'd="' + pathData(e.points, g.routing === "spline") + '"/>' + serialize(style.decorations?.(e.points, stroke)) + "</g>";
  }
  for (const e of g.edges)
    if (e.caption) {
      const c = e.caption, size = c.size || 12;
      svg += '<g data-edge="' + esc(e.id) + '" font-family="' + esc(e.fontStyle?.family || "Arial") + '" font-style="' + (e.fontStyle?.italic ? "italic" : "normal") + '" opacity="' + (e.fontAlpha ?? 255) / 255 + '"><rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + c.h + '" fill="white" rx="4" opacity=".92"/>';
      c.lines.forEach(
        (s, i) => svg += label(
          c.x + c.w / 2,
          c.y + 3 + size + i * size * 1.25,
          s,
          size,
          color(e.fontColor, "#263649"),
          e.fontStyle?.bold ? 700 : 400
        )
      );
      svg += "</g>";
    }
  return svg + "</svg>";
}
function render(input, view) {
  return toSVG(computeView(input, view));
}

return module.exports})
