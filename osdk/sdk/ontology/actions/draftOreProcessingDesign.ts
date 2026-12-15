import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace draftOreProcessingDesign {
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
    flowSheetVersion: {
      displayName: 'FlowSheetVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDraft: {
      displayName: 'IsDraft';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    oreType: {
      displayName: 'OreType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recoveryPercent: {
      displayName: 'RecoveryPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    throughputTonnesPerHour: {
      displayName: 'ThroughputTonnesPerHour';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates a new ore-processing design artifact with initial flow sheet and reagent specifications for licensed engineer review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowSheetVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDraft?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly oreType: ActionParam.PrimitiveType<'string'>;

    readonly recoveryPercent: ActionParam.PrimitiveType<'double'>;

    readonly throughputTonnesPerHour: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new ore-processing design artifact with initial flow sheet and reagent specifications for licensed engineer review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: draftOreProcessingDesign.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<draftOreProcessingDesign.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new ore-processing design artifact with initial flow sheet and reagent specifications for licensed engineer review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [flowSheetVersion]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDraft]
 * @param {ActionParam.PrimitiveType<"string">} oreType
 * @param {ActionParam.PrimitiveType<"double">} recoveryPercent
 * @param {ActionParam.PrimitiveType<"double">} throughputTonnesPerHour
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface draftOreProcessingDesign extends ActionDefinition<draftOreProcessingDesign.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'draftOreProcessingDesign';
    description: 'Creates a new ore-processing design artifact with initial flow sheet and reagent specifications for licensed engineer review.';
    displayName: 'Draft Ore-Processing Design';
    modifiedEntities: {
      OreProcessingDesign: {
        created: true;
        modified: false;
      };
    };
    parameters: draftOreProcessingDesign.ParamsDefinition;
    rid: 'ri.action.draft-ore-processing-design';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'draft-ore-processing-design';

    signatures: draftOreProcessingDesign.Signatures;
  };
  apiName: 'draftOreProcessingDesign';
  type: 'action';
  unsanitizedApiName: 'draft-ore-processing-design';
  osdkMetadata: typeof $osdkMetadata;
}

export const draftOreProcessingDesign: draftOreProcessingDesign = {
  apiName: 'draftOreProcessingDesign',
  type: 'action',
  unsanitizedApiName: 'draft-ore-processing-design',
  osdkMetadata: $osdkMetadata,
};
