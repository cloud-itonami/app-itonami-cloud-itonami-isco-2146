import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2146 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOreProcessingDesign = defineObject({
  apiName: "OreProcessingDesign",
  displayName: "Ore-Processing Design",
  pluralDisplayName: "Ore-Processing Designs",
  description: "An engineering analysis artifact containing ore-processing design calculations, flow sheets, and reagent specifications prepared for licensed engineer review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    oreType: str(),
    throughputTonnesPerHour: dbl(),
    recoveryPercent: dbl(),
    flowSheetVersion: str(),
    isDraft: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMetallurgicalAnalysis = defineObject({
  apiName: "MetallurgicalAnalysis",
  displayName: "Metallurgical Analysis",
  pluralDisplayName: "Metallurgical Analysises",
  description: "A metallurgical test report or analysis record covering sampling, assay results, liberation studies, and bench-scale testwork.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sampleBatchId: str(),
    assayMethod: str(),
    gradePercent: dbl(),
    liberationPercent: dbl(),
    isCertified: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMinePlanReview = defineObject({
  apiName: "MinePlanReview",
  displayName: "Mine-Plan Review",
  pluralDisplayName: "Mine-Plan Reviews",
  description: "A review record for mine plans, extraction layouts, and ventilation designs prepared for licensed engineer sign-off.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planRevision: str(),
    reviewScope: str(),
    findingsCount: int(),
    severityLevel: str(),
    isApproved: bool(),
    reviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only record in the immutable audit ledger capturing governance decisions, actor actions, and engineering determinations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    actionType: str(),
    payloadHash: str(),
    governorDecision: str(),
    isImmutable: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessPhysicsProbe = defineObject({
  apiName: "ProcessPhysicsProbe",
  displayName: "Process Physics Probe",
  pluralDisplayName: "Process Physics Probes",
  description: "A measurement record from the physical-AI bot running physics.edn solvers to validate metallurgical process parameters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    solverName: str(),
    inputParameters: str(),
    outputMetrics: str(),
    exitCode: int(),
    isValid: bool(),
    measuredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy definition governing the independent Governor's allow/block/escalate decisions for actor actions within the engineering support boundary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    scopeCategory: str(),
    decisionMode: str(),
    maxDraftIterations: int(),
    isActive: bool(),
    enforcedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDesignSupportsAnalysis = defineLink({
  apiName: "designSupportsAnalysis",
  one: {
    object: objOreProcessingDesign,
    metadata: {
      apiName: "supportingAnalyses",
      displayName: "supportingAnalyses",
      pluralDisplayName: "supportingAnalyses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMetallurgicalAnalysis,
    metadata: {
      apiName: "supportedDesign",
      displayName: "supportedDesign",
      pluralDisplayName: "supportedDesign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAnalysisFeedsDesign = defineLink({
  apiName: "analysisFeedsDesign",
  one: {
    object: objMetallurgicalAnalysis,
    metadata: {
      apiName: "feedingDesigns",
      displayName: "feedingDesigns",
      pluralDisplayName: "feedingDesigns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOreProcessingDesign,
    metadata: {
      apiName: "sourceAnalysis",
      displayName: "sourceAnalysis",
      pluralDisplayName: "sourceAnalysis",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewCoversDesign = defineLink({
  apiName: "reviewCoversDesign",
  one: {
    object: objMinePlanReview,
    metadata: {
      apiName: "coveredDesigns",
      displayName: "coveredDesigns",
      pluralDisplayName: "coveredDesigns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOreProcessingDesign,
    metadata: {
      apiName: "reviewedDesign",
      displayName: "reviewedDesign",
      pluralDisplayName: "reviewedDesign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerRecordsAction = defineLink({
  apiName: "ledgerRecordsAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governedPolicies",
      displayName: "governedPolicies",
      pluralDisplayName: "governedPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "recordedEntry",
      displayName: "recordedEntry",
      pluralDisplayName: "recordedEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProbeValidatesDesign = defineLink({
  apiName: "probeValidatesDesign",
  one: {
    object: objProcessPhysicsProbe,
    metadata: {
      apiName: "validatingDesigns",
      displayName: "validatingDesigns",
      pluralDisplayName: "validatingDesigns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOreProcessingDesign,
    metadata: {
      apiName: "sourceProbe",
      displayName: "sourceProbe",
      pluralDisplayName: "sourceProbe",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDraftOreProcessingDesign = defineCreateObjectAction({
  objectType: objOreProcessingDesign,
  apiName: "draft-ore-processing-design",
  displayName: "Draft Ore-Processing Design",
  description: "Creates a new ore-processing design artifact with initial flow sheet and reagent specifications for licensed engineer review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    oreType: reqStr(),
    throughputTonnesPerHour: reqDbl(),
    recoveryPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitMetallurgicalAnalysis = defineCreateObjectAction({
  objectType: objMetallurgicalAnalysis,
  apiName: "submit-metallurgical-analysis",
  displayName: "Submit Metallurgical Analysis",
  description: "Submits a completed metallurgical analysis record with assay results and liberation data for inclusion in the design review pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sampleBatchId: reqStr(),
    assayMethod: reqStr(),
    gradePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveMinePlanReview = defineCreateObjectAction({
  objectType: objMinePlanReview,
  apiName: "approve-mine-plan-review",
  displayName: "Approve Mine-Plan Review",
  description: "Marks a mine-plan review as approved, recording the licensed engineer's sign-off determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planRevision: reqStr(),
    reviewScope: reqStr(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the audit ledger capturing an actor action, governor decision, or engineering determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    actionType: reqStr(),
    payloadHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunProcessPhysicsProbe = defineCreateObjectAction({
  objectType: objProcessPhysicsProbe,
  apiName: "run-process-physics-probe",
  displayName: "Run Process Physics Probe",
  description: "Executes a physics.edn solver measurement via the physical-AI bot and records the probe result for design validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    solverName: reqStr(),
    inputParameters: reqStr(),
    outputMetrics: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Activates or deactivates a governor policy rule governing actor actions within the engineering support boundary.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    scopeCategory: reqStr(),
    decisionMode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
