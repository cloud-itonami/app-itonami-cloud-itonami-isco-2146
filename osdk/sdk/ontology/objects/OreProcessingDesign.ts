import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MetallurgicalAnalysis } from './MetallurgicalAnalysis.js';
import type { MinePlanReview } from './MinePlanReview.js';
import type { ProcessPhysicsProbe } from './ProcessPhysicsProbe.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace OreProcessingDesign {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'flowSheetVersion'
    | 'governanceStatus'
    | 'isDraft'
    | 'oreType'
    | 'recoveryPercent'
    | 'throughputTonnesPerHour'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly reviewedDesign: $SingleLinkAccessor<MinePlanReview>;
    readonly sourceAnalysis: $SingleLinkAccessor<MetallurgicalAnalysis>;
    readonly sourceProbe: $SingleLinkAccessor<ProcessPhysicsProbe>;
    readonly supportingAnalyses: MetallurgicalAnalysis.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlowSheetVersion'
     */
    readonly flowSheetVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDraft'
     */
    readonly isDraft: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OreType'
     */
    readonly oreType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecoveryPercent'
     */
    readonly recoveryPercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThroughputTonnesPerHour'
     */
    readonly throughputTonnesPerHour: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<OreProcessingDesign, OreProcessingDesign.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OreProcessingDesign.Props = keyof OreProcessingDesign.Props,
  > = $Osdk.Instance<OreProcessingDesign, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OreProcessingDesign.Props = keyof OreProcessingDesign.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OreProcessingDesign extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OreProcessingDesign';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OreProcessingDesign.ObjectSet;
    props: OreProcessingDesign.Props;
    linksType: OreProcessingDesign.Links;
    strictProps: OreProcessingDesign.StrictProps;
    requiredProps: 'entityId';
    apiName: 'OreProcessingDesign';
    description: 'An engineering analysis artifact containing ore-processing design calculations, flow sheets, and reagent specifications prepared for licensed engineer review.';
    displayName: 'Ore-Processing Design';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      reviewedDesign: $ObjectMetadata.Link<MinePlanReview, false>;
      sourceAnalysis: $ObjectMetadata.Link<MetallurgicalAnalysis, false>;
      sourceProbe: $ObjectMetadata.Link<ProcessPhysicsProbe, false>;
      supportingAnalyses: $ObjectMetadata.Link<MetallurgicalAnalysis, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlowSheetVersion'
       */
      flowSheetVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDraft'
       */
      isDraft: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OreType'
       */
      oreType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecoveryPercent'
       */
      recoveryPercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThroughputTonnesPerHour'
       */
      throughputTonnesPerHour: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.OreProcessingDesign';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const OreProcessingDesign = {
  type: 'object',
  apiName: 'OreProcessingDesign',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OreProcessingDesign',
  },
} satisfies OreProcessingDesign & { internalDoNotUseMetadata: { rid: string } } as OreProcessingDesign;
