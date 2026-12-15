import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runProcessPhysicsProbe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exitCode: {
      displayName: 'ExitCode';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inputParameters: {
      displayName: 'InputParameters';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    outputMetrics: {
      displayName: 'OutputMetrics';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    solverName: {
      displayName: 'SolverName';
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
   * Executes a physics.edn solver measurement via the physical-AI bot and records the probe result for design validation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exitCode?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inputParameters: ActionParam.PrimitiveType<'string'>;

    readonly isValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly outputMetrics: ActionParam.PrimitiveType<'string'>;

    readonly solverName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a physics.edn solver measurement via the physical-AI bot and records the probe result for design validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runProcessPhysicsProbe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runProcessPhysicsProbe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a physics.edn solver measurement via the physical-AI bot and records the probe result for design validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [exitCode]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inputParameters
 * @param {ActionParam.PrimitiveType<"boolean">} [isValid]
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"string">} outputMetrics
 * @param {ActionParam.PrimitiveType<"string">} solverName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runProcessPhysicsProbe extends ActionDefinition<runProcessPhysicsProbe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runProcessPhysicsProbe';
    description: 'Executes a physics.edn solver measurement via the physical-AI bot and records the probe result for design validation.';
    displayName: 'Run Process Physics Probe';
    modifiedEntities: {
      ProcessPhysicsProbe: {
        created: true;
        modified: false;
      };
    };
    parameters: runProcessPhysicsProbe.ParamsDefinition;
    rid: 'ri.action.run-process-physics-probe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-process-physics-probe';

    signatures: runProcessPhysicsProbe.Signatures;
  };
  apiName: 'runProcessPhysicsProbe';
  type: 'action';
  unsanitizedApiName: 'run-process-physics-probe';
  osdkMetadata: typeof $osdkMetadata;
}

export const runProcessPhysicsProbe: runProcessPhysicsProbe = {
  apiName: 'runProcessPhysicsProbe',
  type: 'action',
  unsanitizedApiName: 'run-process-physics-probe',
  osdkMetadata: $osdkMetadata,
};
