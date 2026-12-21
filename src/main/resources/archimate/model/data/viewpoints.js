// Adapté de archi-online (MIT), voir LICENSE.txt. Généré par docs/migration/generate.js.
const STRATEGY_ELEMENTS = [
  "Resource",
  "Capability",
  "ValueStream",
  "CourseOfAction"
];
const BUSINESS_ELEMENTS = [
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
const APPLICATION_ELEMENTS = [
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
const TECHNOLOGY_ELEMENTS = [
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
const PHYSICAL_ELEMENTS = [
  "Equipment",
  "Facility",
  "DistributionNetwork",
  "Material"
];
const MOTIVATION_ELEMENTS = [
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
const IMPLEMENTATION_MIGRATION_ELEMENTS = [
  "WorkPackage",
  "Deliverable",
  "ImplementationEvent",
  "Plateau",
  "Gap"
];
const VIEWPOINTS = [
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
const byId = new Map(VIEWPOINTS.map((vp) => [vp.id, vp]));
const ALWAYS_ALLOWED = /* @__PURE__ */ new Set(["Junction", "Grouping"]);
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
function viewpointName(id) {
  return id && byId.get(id)?.name || "";
}
export {
  VIEWPOINTS,
  isAllowedElementInViewpoint,
  isAllowedRelationshipInViewpoint,
  viewpointName
};
