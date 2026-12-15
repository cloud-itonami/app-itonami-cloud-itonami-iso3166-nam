import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitProcurementRegistration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completenessScore: {
      displayName: 'CompletenessScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    portalName: {
      displayName: 'PortalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationId: {
      displayName: 'RegistrationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionDate: {
      displayName: 'SubmissionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Submit a new procurement portal registration for an operator and track its status.
   */
  export interface Params {
    readonly completenessScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly portalName: ActionParam.PrimitiveType<'string'>;

    readonly registrationId: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly submissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a new procurement portal registration for an operator and track its status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitProcurementRegistration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitProcurementRegistration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a new procurement portal registration for an operator and track its status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [completenessScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} portalName
 * @param {ActionParam.PrimitiveType<"string">} registrationId
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitProcurementRegistration extends ActionDefinition<submitProcurementRegistration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitProcurementRegistration';
    description: 'Submit a new procurement portal registration for an operator and track its status.';
    displayName: 'Submit Procurement Registration';
    modifiedEntities: {
      ProcurementRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: submitProcurementRegistration.ParamsDefinition;
    rid: 'ri.action.submit-procurement-registration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-procurement-registration';

    signatures: submitProcurementRegistration.Signatures;
  };
  apiName: 'submitProcurementRegistration';
  type: 'action';
  unsanitizedApiName: 'submit-procurement-registration';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitProcurementRegistration: submitProcurementRegistration = {
  apiName: 'submitProcurementRegistration',
  type: 'action',
  unsanitizedApiName: 'submit-procurement-registration',
  osdkMetadata: $osdkMetadata,
};
