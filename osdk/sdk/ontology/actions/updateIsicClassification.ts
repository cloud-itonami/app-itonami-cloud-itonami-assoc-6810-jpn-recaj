import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateIsicClassification {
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
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isicDescription: {
      displayName: 'IsicDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    linkedAssociationCount: {
      displayName: 'LinkedAssociationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sectorLevel: {
      displayName: 'SectorLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Updates an ISIC classification entry with new linked associations or revised descriptions.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly isicDescription: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly linkedAssociationCount: ActionParam.PrimitiveType<'integer'>;

    readonly sectorLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates an ISIC classification entry with new linked associations or revised descriptions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateIsicClassification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateIsicClassification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates an ISIC classification entry with new linked associations or revised descriptions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"string">} isicDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"integer">} linkedAssociationCount
 * @param {ActionParam.PrimitiveType<"integer">} sectorLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateIsicClassification extends ActionDefinition<updateIsicClassification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateIsicClassification';
    description: 'Updates an ISIC classification entry with new linked associations or revised descriptions.';
    displayName: 'Update ISIC Classification';
    modifiedEntities: {
      IsicClassification: {
        created: true;
        modified: false;
      };
    };
    parameters: updateIsicClassification.ParamsDefinition;
    rid: 'ri.action.update-isic-classification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-isic-classification';

    signatures: updateIsicClassification.Signatures;
  };
  apiName: 'updateIsicClassification';
  type: 'action';
  unsanitizedApiName: 'update-isic-classification';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateIsicClassification: updateIsicClassification = {
  apiName: 'updateIsicClassification',
  type: 'action',
  unsanitizedApiName: 'update-isic-classification',
  osdkMetadata: $osdkMetadata,
};
