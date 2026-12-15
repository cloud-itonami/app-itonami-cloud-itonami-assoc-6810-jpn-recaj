export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6810-jpn-recaj" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-68-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.recaj6810jpnselfregulatorycatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6810JpnRe" as const;
export const ONTOLOGY_DISPLAY_NAME = "RECAJ Real Estate Association Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for The Real Estate Companies Association of Japan (不動産協会) industry self-regulatory rule catalog aligned to ISIC 6810, governing compliance facts, association rules, and audit-ledger verifica" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/recaj-6810-jpn-self-regulatory-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AssociationRule": "ruleId",
  "MemberCompany": "memberId",
  "ComplianceFact": "factId",
  "AuditLedgerEntry": "ledgerEntryId",
  "IsicClassification": "isicCode",
  "CitationSource": "citationId"
} as const;
export const ACTION_BINDINGS = {
  "publish-association-rule": {
    "objectType": "AssociationRule",
    "primaryKey": "ruleId"
  },
  "verify-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "factId"
  },
  "register-member-company": {
    "objectType": "MemberCompany",
    "primaryKey": "memberId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "update-isic-classification": {
    "objectType": "IsicClassification",
    "primaryKey": "isicCode"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
