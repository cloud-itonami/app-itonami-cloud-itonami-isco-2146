import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateGovernorPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionMode: {
      displayName: 'DecisionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enforcedAt: {
      displayName: 'EnforcedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxDraftIterations: {
      displayName: 'MaxDraftIterations';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    policyName: {
      displayName: 'PolicyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scopeCategory: {
      displayName: 'ScopeCategory';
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
   * Activates or deactivates a governor policy rule governing actor actions within the engineering support boundary.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionMode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxDraftIterations?: ActionParam.PrimitiveType<'integer'> | null;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly scopeCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates or deactivates a governor policy rule governing actor actions within the engineering support boundary.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateGovernorPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateGovernorPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates or deactivates a governor policy rule governing actor actions within the engineering support boundary.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionMode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enforcedAt]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} [maxDraftIterations]
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"string">} scopeCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateGovernorPolicy extends ActionDefinition<activateGovernorPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateGovernorPolicy';
    description: 'Activates or deactivates a governor policy rule governing actor actions within the engineering support boundary.';
    displayName: 'Activate Governor Policy';
    modifiedEntities: {
      GovernorPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: activateGovernorPolicy.ParamsDefinition;
    rid: 'ri.action.activate-governor-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-governor-policy';

    signatures: activateGovernorPolicy.Signatures;
  };
  apiName: 'activateGovernorPolicy';
  type: 'action';
  unsanitizedApiName: 'activate-governor-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateGovernorPolicy: activateGovernorPolicy = {
  apiName: 'activateGovernorPolicy',
  type: 'action',
  unsanitizedApiName: 'activate-governor-policy',
  osdkMetadata: $osdkMetadata,
};
