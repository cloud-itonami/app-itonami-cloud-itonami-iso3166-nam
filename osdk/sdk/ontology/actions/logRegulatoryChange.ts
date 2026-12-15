import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logRegulatoryChange {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    changeDescription: {
      displayName: 'ChangeDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    changeId: {
      displayName: 'ChangeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedDate: {
      displayName: 'DetectedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    impactLevel: {
      displayName: 'ImpactLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceAuthority: {
      displayName: 'SourceAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a newly detected regulatory change and assess its impact level.
   */
  export interface Params {
    readonly changeDescription: ActionParam.PrimitiveType<'string'>;

    readonly changeId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly impactLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceAuthority: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a newly detected regulatory change and assess its impact level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logRegulatoryChange.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logRegulatoryChange.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a newly detected regulatory change and assess its impact level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} changeDescription
 * @param {ActionParam.PrimitiveType<"string">} changeId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [impactLevel]
 * @param {ActionParam.PrimitiveType<"string">} sourceAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logRegulatoryChange extends ActionDefinition<logRegulatoryChange.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logRegulatoryChange';
    description: 'Record a newly detected regulatory change and assess its impact level.';
    displayName: 'Log Regulatory Change';
    modifiedEntities: {
      RegulatoryChange: {
        created: true;
        modified: false;
      };
    };
    parameters: logRegulatoryChange.ParamsDefinition;
    rid: 'ri.action.log-regulatory-change';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-regulatory-change';

    signatures: logRegulatoryChange.Signatures;
  };
  apiName: 'logRegulatoryChange';
  type: 'action';
  unsanitizedApiName: 'log-regulatory-change';
  osdkMetadata: typeof $osdkMetadata;
}

export const logRegulatoryChange: logRegulatoryChange = {
  apiName: 'logRegulatoryChange',
  type: 'action',
  unsanitizedApiName: 'log-regulatory-change',
  osdkMetadata: $osdkMetadata,
};
