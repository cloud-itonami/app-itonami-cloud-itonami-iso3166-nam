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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-nam under ADR-2608130100 and ADR-0093.",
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

export const objMarketEntryOperator = defineObject({
  apiName: "MarketEntryOperator",
  displayName: "Market-Entry Operator",
  pluralDisplayName: "Market-Entry Operators",
  description: "An incorporated entity (co-firm, ISCO, or ISIC blueprint fork) seeking Namibian public-sector market access.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    iso3166Code: str(),
    registrationDate: ts(),
    isCrossBorder: bool(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistration = defineObject({
  apiName: "ProcurementRegistration",
  displayName: "Procurement Registration",
  pluralDisplayName: "Procurement Registrations",
  description: "A registration record for an operator on the Namibian Central Supplier Database (CSD) or relevant procurement portal.",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    portalName: str(),
    submissionDate: ts(),
    status: str(),
    completenessScore: dbl(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxComplianceRecord = defineObject({
  apiName: "TaxComplianceRecord",
  displayName: "Tax Compliance Record",
  pluralDisplayName: "Tax Compliance Records",
  description: "A record tracking Namibia Revenue Authority (NamRA) tax registration and filing obligations for the operator.",
  primaryKeyPropertyApiName: "taxRecordId",
  titlePropertyApiName: "taxRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taxRecordId: str(),
    taxType: str(),
    filingDeadline: ts(),
    isCompliant: bool(),
    penaltyAmount: dbl(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLocalContentRule = defineObject({
  apiName: "LocalContentRule",
  displayName: "Local-Content Rule",
  pluralDisplayName: "Local-Content Rules",
  description: "A Namibian local-content regulation or procurement preference rule applicable to government contracts.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    regulationCode: str(),
    minimumLocalPercentage: dbl(),
    effectiveDate: ts(),
    isEnforced: bool(),
    registrationId: str(),
    changeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A phase in the market-entry compliance journey, tracked via the marketentry/phase module.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    estimatedDurationDays: int(),
    isBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryChange = defineObject({
  apiName: "RegulatoryChange",
  displayName: "Regulatory Change",
  pluralDisplayName: "Regulatory Changes",
  description: "A monitored regulatory change affecting Namibian public-procurement or business-registration requirements.",
  primaryKeyPropertyApiName: "changeId",
  titlePropertyApiName: "changeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    changeId: str(),
    sourceAuthority: str(),
    changeDescription: str(),
    detectedDate: ts(),
    impactLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHasRegistration = defineLink({
  apiName: "operatorHasRegistration",
  one: {
    object: objMarketEntryOperator,
    metadata: {
      apiName: "registrations",
      displayName: "registrations",
      pluralDisplayName: "registrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorHasTaxRecord = defineLink({
  apiName: "operatorHasTaxRecord",
  one: {
    object: objMarketEntryOperator,
    metadata: {
      apiName: "taxRecords",
      displayName: "taxRecords",
      pluralDisplayName: "taxRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxComplianceRecord,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistrationSubjectToRule = defineLink({
  apiName: "registrationSubjectToRule",
  one: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLocalContentRule,
    metadata: {
      apiName: "registration",
      displayName: "registration",
      pluralDisplayName: "registration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registrationId",
});

export const linkPhaseGovernsOperator = defineLink({
  apiName: "phaseGovernsOperator",
  one: {
    object: objCompliancePhase,
    metadata: {
      apiName: "governedOperators",
      displayName: "governedOperators",
      pluralDisplayName: "governedOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryOperator,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkRegulatoryChangeAffectsRule = defineLink({
  apiName: "regulatoryChangeAffectsRule",
  one: {
    object: objRegulatoryChange,
    metadata: {
      apiName: "affectedRules",
      displayName: "affectedRules",
      pluralDisplayName: "affectedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLocalContentRule,
    metadata: {
      apiName: "regulatoryChange",
      displayName: "regulatoryChange",
      pluralDisplayName: "regulatoryChange",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "changeId",
});

export const actionRegisterOperatorEntity = defineCreateObjectAction({
  objectType: objMarketEntryOperator,
  apiName: "register-operator-entity",
  displayName: "Register Operator Entity",
  description: "Create a new market-entry operator record with initial incorporation details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    iso3166Code: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitProcurementRegistration = defineCreateObjectAction({
  objectType: objProcurementRegistration,
  apiName: "submit-procurement-registration",
  displayName: "Submit Procurement Registration",
  description: "Submit a new procurement portal registration for an operator and track its status.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    portalName: reqStr(),
    submissionDate: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateTaxComplianceStatus = defineCreateObjectAction({
  objectType: objTaxComplianceRecord,
  apiName: "update-tax-compliance-status",
  displayName: "Update Tax Compliance Status",
  description: "Update the compliance status and penalty amount for a tax filing record.",
  status: "active",
  parameterConfiguration: {
    taxRecordId: reqStr(),
    taxType: reqStr(),
    filingDeadline: reqTs(),
    isCompliant: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Mark a compliance phase as completed and unblock subsequent phases.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    estimatedDurationDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogRegulatoryChange = defineCreateObjectAction({
  objectType: objRegulatoryChange,
  apiName: "log-regulatory-change",
  displayName: "Log Regulatory Change",
  description: "Record a newly detected regulatory change and assess its impact level.",
  status: "active",
  parameterConfiguration: {
    changeId: reqStr(),
    sourceAuthority: reqStr(),
    changeDescription: reqStr(),
    detectedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
