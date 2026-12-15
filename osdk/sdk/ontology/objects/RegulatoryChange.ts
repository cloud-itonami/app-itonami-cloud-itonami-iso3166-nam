import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LocalContentRule } from './LocalContentRule.js';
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

export namespace RegulatoryChange {
  export type PropertyKeys =
    | 'changeDescription'
    | 'changeId'
    | 'createdAt'
    | 'detectedDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'impactLevel'
    | 'sourceAuthority'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly affectedRules: LocalContentRule.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChangeDescription'
     */
    readonly changeDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChangeId'
     */
    readonly changeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DetectedDate'
     */
    readonly detectedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ImpactLevel'
     */
    readonly impactLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceAuthority'
     */
    readonly sourceAuthority: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RegulatoryChange, RegulatoryChange.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryChange.Props = keyof RegulatoryChange.Props,
  > = $Osdk.Instance<RegulatoryChange, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryChange.Props = keyof RegulatoryChange.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatoryChange extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatoryChange';
  primaryKeyApiName: 'changeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatoryChange.ObjectSet;
    props: RegulatoryChange.Props;
    linksType: RegulatoryChange.Links;
    strictProps: RegulatoryChange.StrictProps;
    requiredProps: 'changeId';
    apiName: 'RegulatoryChange';
    description: 'A monitored regulatory change affecting Namibian public-procurement or business-registration requirements.';
    displayName: 'Regulatory Change';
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
      affectedRules: $ObjectMetadata.Link<LocalContentRule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'changeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChangeDescription'
       */
      changeDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChangeId'
       */
      changeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DetectedDate'
       */
      detectedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ImpactLevel'
       */
      impactLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceAuthority'
       */
      sourceAuthority: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RegulatoryChange';
    status: 'ACTIVE';
    titleProperty: 'changeId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatoryChange = {
  type: 'object',
  apiName: 'RegulatoryChange',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'changeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatoryChange',
  },
} satisfies RegulatoryChange & { internalDoNotUseMetadata: { rid: string } } as RegulatoryChange;
