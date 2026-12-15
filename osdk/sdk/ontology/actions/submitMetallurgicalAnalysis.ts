import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitMetallurgicalAnalysis {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assayMethod: {
      displayName: 'AssayMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    gradePercent: {
      displayName: 'GradePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isCertified: {
      displayName: 'IsCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    liberationPercent: {
      displayName: 'LiberationPercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sampleBatchId: {
      displayName: 'SampleBatchId';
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
   * Submits a completed metallurgical analysis record with assay results and liberation data for inclusion in the design review pipeline.
   */
  export interface Params {
    readonly assayMethod: ActionParam.PrimitiveType<'string'>;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gradePercent: ActionParam.PrimitiveType<'double'>;

    readonly isCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly liberationPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly sampleBatchId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a completed metallurgical analysis record with assay results and liberation data for inclusion in the design review pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitMetallurgicalAnalysis.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitMetallurgicalAnalysis.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a completed metallurgical analysis record with assay results and liberation data for inclusion in the design review pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assayMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} gradePercent
 * @param {ActionParam.PrimitiveType<"boolean">} [isCertified]
 * @param {ActionParam.PrimitiveType<"double">} [liberationPercent]
 * @param {ActionParam.PrimitiveType<"string">} sampleBatchId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitMetallurgicalAnalysis extends ActionDefinition<submitMetallurgicalAnalysis.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitMetallurgicalAnalysis';
    description: 'Submits a completed metallurgical analysis record with assay results and liberation data for inclusion in the design review pipeline.';
    displayName: 'Submit Metallurgical Analysis';
    modifiedEntities: {
      MetallurgicalAnalysis: {
        created: true;
        modified: false;
      };
    };
    parameters: submitMetallurgicalAnalysis.ParamsDefinition;
    rid: 'ri.action.submit-metallurgical-analysis';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-metallurgical-analysis';

    signatures: submitMetallurgicalAnalysis.Signatures;
  };
  apiName: 'submitMetallurgicalAnalysis';
  type: 'action';
  unsanitizedApiName: 'submit-metallurgical-analysis';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitMetallurgicalAnalysis: submitMetallurgicalAnalysis = {
  apiName: 'submitMetallurgicalAnalysis',
  type: 'action',
  unsanitizedApiName: 'submit-metallurgical-analysis',
  osdkMetadata: $osdkMetadata,
};
