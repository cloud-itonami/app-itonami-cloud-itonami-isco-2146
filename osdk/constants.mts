export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2146" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-214-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.miningengineeringsupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2146" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-2146 Mining Engineering Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous LLM/advisor support operations behind an independent Governor, covering ore-processing design, metallurgical analysis, mine-plan review, and audit-ledger governance for license" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mining-engineering-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OreProcessingDesign": "entityId",
  "MetallurgicalAnalysis": "entityId",
  "MinePlanReview": "entityId",
  "AuditLedgerEntry": "entityId",
  "ProcessPhysicsProbe": "entityId",
  "GovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "draft-ore-processing-design": {
    "objectType": "OreProcessingDesign",
    "primaryKey": "entityId"
  },
  "submit-metallurgical-analysis": {
    "objectType": "MetallurgicalAnalysis",
    "primaryKey": "entityId"
  },
  "approve-mine-plan-review": {
    "objectType": "MinePlanReview",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "run-process-physics-probe": {
    "objectType": "ProcessPhysicsProbe",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
