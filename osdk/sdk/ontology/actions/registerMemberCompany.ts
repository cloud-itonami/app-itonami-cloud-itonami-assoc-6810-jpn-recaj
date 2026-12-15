import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMemberCompany {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    companyName: {
      displayName: 'CompanyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceScore: {
      displayName: 'ComplianceScore';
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
    isGoodStanding: {
      displayName: 'IsGoodStanding';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memberId: {
      displayName: 'MemberId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    membershipDate: {
      displayName: 'MembershipDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    prefectureCode: {
      displayName: 'PrefectureCode';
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
   * Registers a new real estate company as a RECAJ member and initializes its compliance tracking.
   */
  export interface Params {
    readonly companyName: ActionParam.PrimitiveType<'string'>;

    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGoodStanding?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memberId: ActionParam.PrimitiveType<'string'>;

    readonly membershipDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly prefectureCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new real estate company as a RECAJ member and initializes its compliance tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMemberCompany.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMemberCompany.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new real estate company as a RECAJ member and initializes its compliance tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} companyName
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isGoodStanding]
 * @param {ActionParam.PrimitiveType<"string">} memberId
 * @param {ActionParam.PrimitiveType<"timestamp">} membershipDate
 * @param {ActionParam.PrimitiveType<"string">} prefectureCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMemberCompany extends ActionDefinition<registerMemberCompany.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMemberCompany';
    description: 'Registers a new real estate company as a RECAJ member and initializes its compliance tracking.';
    displayName: 'Register Member Company';
    modifiedEntities: {
      MemberCompany: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMemberCompany.ParamsDefinition;
    rid: 'ri.action.register-member-company';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-member-company';

    signatures: registerMemberCompany.Signatures;
  };
  apiName: 'registerMemberCompany';
  type: 'action';
  unsanitizedApiName: 'register-member-company';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMemberCompany: registerMemberCompany = {
  apiName: 'registerMemberCompany',
  type: 'action',
  unsanitizedApiName: 'register-member-company',
  osdkMetadata: $osdkMetadata,
};
