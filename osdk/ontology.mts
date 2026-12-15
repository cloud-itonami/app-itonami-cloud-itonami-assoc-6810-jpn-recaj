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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-6810-jpn-recaj under ADR-2608130100 and ADR-0093.",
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

export const objAssociationRule = defineObject({
  apiName: "AssociationRule",
  displayName: "Association Rule",
  pluralDisplayName: "Association Rules",
  description: "A self-regulatory rule published by RECAJ governing conduct of member real estate companies under ISIC 6810.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleBody: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isActive: bool(),
    memberId: str(),
    factId: str(),
    isicCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberCompany = defineObject({
  apiName: "MemberCompany",
  displayName: "Member Company",
  pluralDisplayName: "Member Companys",
  description: "A real estate company that is a member of RECAJ and subject to its self-regulatory rules.",
  primaryKeyPropertyApiName: "memberId",
  titlePropertyApiName: "memberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberId: str(),
    companyName: str(),
    prefectureCode: str(),
    membershipDate: ts(),
    complianceScore: dbl(),
    isGoodStanding: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFact = defineObject({
  apiName: "ComplianceFact",
  displayName: "Compliance Fact",
  pluralDisplayName: "Compliance Facts",
  description: "A verified factual assertion about a member company's adherence to a specific association rule.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    factStatement: str(),
    verificationStatus: str(),
    verifiedAt: ts(),
    confidenceLevel: dbl(),
    isCitationValid: bool(),
    ledgerEntryId: str(),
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
  description: "An immutable entry in the audit ledger recording a compliance-related event or decision.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorId: str(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIsicClassification = defineObject({
  apiName: "IsicClassification",
  displayName: "ISIC Classification",
  pluralDisplayName: "ISIC Classifications",
  description: "An ISIC (International Standard Industrial Classification) code entry used to categorize industry activities.",
  primaryKeyPropertyApiName: "isicCode",
  titlePropertyApiName: "isicCode",
  implementsInterfaces: interfaceMapping,
  properties: {
    isicCode: str(),
    isicDescription: str(),
    sectorLevel: int(),
    linkedAssociationCount: int(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationSource = defineObject({
  apiName: "CitationSource",
  displayName: "Citation Source",
  pluralDisplayName: "Citation Sources",
  description: "A referenceable source document or authority cited in association rules or compliance facts.",
  primaryKeyPropertyApiName: "citationId",
  titlePropertyApiName: "citationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    citationId: str(),
    sourceTitle: str(),
    sourceUrl: str(),
    publicationDate: ts(),
    isPeerReviewed: bool(),
    retrievalCount: int(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberCompanySubjectToRule = defineLink({
  apiName: "memberCompanySubjectToRule",
  one: {
    object: objMemberCompany,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationRule,
    metadata: {
      apiName: "subjectMembers",
      displayName: "subjectMembers",
      pluralDisplayName: "subjectMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkComplianceFactVerifiesRule = defineLink({
  apiName: "complianceFactVerifiesRule",
  one: {
    object: objComplianceFact,
    metadata: {
      apiName: "verifyingFacts",
      displayName: "verifyingFacts",
      pluralDisplayName: "verifyingFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationRule,
    metadata: {
      apiName: "verifiedRule",
      displayName: "verifiedRule",
      pluralDisplayName: "verifiedRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "factId",
});

export const linkAuditLedgerEntryRecordsFact = defineLink({
  apiName: "auditLedgerEntryRecordsFact",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "recordedFact",
      displayName: "recordedFact",
      pluralDisplayName: "recordedFact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const linkAssociationRuleCitesSource = defineLink({
  apiName: "associationRuleCitesSource",
  one: {
    object: objAssociationRule,
    metadata: {
      apiName: "citedSources",
      displayName: "citedSources",
      pluralDisplayName: "citedSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationSource,
    metadata: {
      apiName: "citingRules",
      displayName: "citingRules",
      pluralDisplayName: "citingRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkIsicClassificationCoversAssociation = defineLink({
  apiName: "isicClassificationCoversAssociation",
  one: {
    object: objIsicClassification,
    metadata: {
      apiName: "coveredRules",
      displayName: "coveredRules",
      pluralDisplayName: "coveredRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssociationRule,
    metadata: {
      apiName: "classification",
      displayName: "classification",
      pluralDisplayName: "classification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "isicCode",
});

export const actionPublishAssociationRule = defineCreateObjectAction({
  objectType: objAssociationRule,
  apiName: "publish-association-rule",
  displayName: "Publish Association Rule",
  description: "Publishes a new self-regulatory rule to the RECAJ catalog and triggers audit ledger recording.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyComplianceFact = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "verify-compliance-fact",
  displayName: "Verify Compliance Fact",
  description: "Verifies a compliance fact against its cited sources and updates verification status.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    factStatement: reqStr(),
    verificationStatus: reqStr(),
    verifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMemberCompany = defineCreateObjectAction({
  objectType: objMemberCompany,
  apiName: "register-member-company",
  displayName: "Register Member Company",
  description: "Registers a new real estate company as a RECAJ member and initializes its compliance tracking.",
  status: "active",
  parameterConfiguration: {
    memberId: reqStr(),
    companyName: reqStr(),
    prefectureCode: reqStr(),
    membershipDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Seals an audit ledger entry as immutable, preventing further modification.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateIsicClassification = defineCreateObjectAction({
  objectType: objIsicClassification,
  apiName: "update-isic-classification",
  displayName: "Update ISIC Classification",
  description: "Updates an ISIC classification entry with new linked associations or revised descriptions.",
  status: "active",
  parameterConfiguration: {
    isicCode: reqStr(),
    isicDescription: reqStr(),
    sectorLevel: reqInt(),
    linkedAssociationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
