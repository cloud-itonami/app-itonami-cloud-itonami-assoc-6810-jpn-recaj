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

export namespace CitationSource {
  export type PropertyKeys =
    | 'citationId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPeerReviewed'
    | 'publicationDate'
    | 'retrievalCount'
    | 'ruleId'
    | 'sourceTitle'
    | 'sourceUrl'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly citingRules: $SingleLinkAccessor<AssociationRule>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CitationId'
     */
    readonly citationId: $PropType['string'];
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
     *   display name: 'IsPeerReviewed'
     */
    readonly isPeerReviewed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationDate'
     */
    readonly publicationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetrievalCount'
     */
    readonly retrievalCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleId'
     */
    readonly ruleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceTitle'
     */
    readonly sourceTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceUrl'
     */
    readonly sourceUrl: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CitationSource, CitationSource.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CitationSource.Props = keyof CitationSource.Props,
  > = $Osdk.Instance<CitationSource, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CitationSource.Props = keyof CitationSource.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CitationSource extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CitationSource';
  primaryKeyApiName: 'citationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CitationSource.ObjectSet;
    props: CitationSource.Props;
    linksType: CitationSource.Links;
    strictProps: CitationSource.StrictProps;
    requiredProps: 'citationId';
    apiName: 'CitationSource';
    description: 'A referenceable source document or authority cited in association rules or compliance facts.';
    displayName: 'Citation Source';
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
      citingRules: $ObjectMetadata.Link<AssociationRule, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'citationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CitationId'
       */
      citationId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsPeerReviewed'
       */
      isPeerReviewed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationDate'
       */
      publicationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetrievalCount'
       */
      retrievalCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleId'
       */
      ruleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceTitle'
       */
      sourceTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceUrl'
       */
      sourceUrl: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CitationSource';
    status: 'ACTIVE';
    titleProperty: 'citationId';
    type: 'object';
    visibility: undefined;
  };
}

export const CitationSource = {
  type: 'object',
  apiName: 'CitationSource',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'citationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CitationSource',
  },
} satisfies CitationSource & { internalDoNotUseMetadata: { rid: string } } as CitationSource;
