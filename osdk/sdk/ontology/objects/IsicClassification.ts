import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AssociationRule } from './AssociationRule.js';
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

export namespace IsicClassification {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isicCode'
    | 'isicDescription'
    | 'lastUpdated'
    | 'linkedAssociationCount'
    | 'sectorLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveredRules: AssociationRule.ObjectSet;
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
     *   display name: 'IsicCode'
     */
    readonly isicCode: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsicDescription'
     */
    readonly isicDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkedAssociationCount'
     */
    readonly linkedAssociationCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectorLevel'
     */
    readonly sectorLevel: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<IsicClassification, IsicClassification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IsicClassification.Props = keyof IsicClassification.Props,
  > = $Osdk.Instance<IsicClassification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IsicClassification.Props = keyof IsicClassification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IsicClassification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IsicClassification';
  primaryKeyApiName: 'isicCode';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IsicClassification.ObjectSet;
    props: IsicClassification.Props;
    linksType: IsicClassification.Links;
    strictProps: IsicClassification.StrictProps;
    requiredProps: 'isicCode';
    apiName: 'IsicClassification';
    description: 'An ISIC (International Standard Industrial Classification) code entry used to categorize industry activities.';
    displayName: 'ISIC Classification';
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
      coveredRules: $ObjectMetadata.Link<AssociationRule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'isicCode';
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
       *   display name: 'IsicCode'
       */
      isicCode: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsicDescription'
       */
      isicDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkedAssociationCount'
       */
      linkedAssociationCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectorLevel'
       */
      sectorLevel: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.IsicClassification';
    status: 'ACTIVE';
    titleProperty: 'isicCode';
    type: 'object';
    visibility: undefined;
  };
}

export const IsicClassification = {
  type: 'object',
  apiName: 'IsicClassification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'isicCode',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IsicClassification',
  },
} satisfies IsicClassification & { internalDoNotUseMetadata: { rid: string } } as IsicClassification;
