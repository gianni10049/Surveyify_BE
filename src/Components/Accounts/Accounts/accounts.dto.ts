import { Types } from "mongoose";
import { PermissionDto } from "../../Permissions/Permissions/permissions.dto";
import { PermissionGroupDto } from "../../Permissions/PermissionsGroups/permissions_groups.dto";

export class AccountDto {
  readonly _id: Types.ObjectId;
  email: string;
  password: string;
  name?: string;
  surname?: string;
  sex?: string;
  birthday_date?: Date;
  profile_pic?: string;

  permissions?: PermissionDto[];
  groups_permissions?: PermissionGroupDto[];

  temporary_code_recovery?: string;
  code_recovery_try?: number;

  device_id?: string;
  social_login: boolean;

  new_account?: boolean;

  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export class AccountGetInputDto {
  _id?: Types.ObjectId;
  name?: string;
  email?: string;
}

export class AccountListInputDto {
  _id?: Types.ObjectId;
  email?: string;
  roles?: any;
}

export class AccountUpdateInputDto {
  email?: string;
  password?: string;
  name?: string;
  surname?: string;
  sex?: string;
  birthday_date?: Date;
  profile_pic?: string;

  temporary_code_recovery?: string;
  code_recovery_try?: number;

  device_id?: string;
  social_login?: boolean;

  permissions?: Types.ObjectId[];
  groups_permissions?: Types.ObjectId[];

  active?: boolean;
  updatedAt?: Date;
}

export class AccountCreateInputDto {
  email?: string;
  password?: string;
  name?: string;
  surname?: string;
  sex?: string;
  birthday_date?: Date;
  profile_pic?: string;

  device_id?: string;
  social_login?: boolean;

  new_account?: boolean;
  active?: boolean;
}

export class AccountsDeleteInputDto {
  _id: Types.ObjectId;
}

export class AccountsDestroyDto {}


export class LoginDto {
  email: string;
  password: string;
  device_id: string;
  social_login: boolean;
  backoffice: boolean;
}

export class RegistrationDto {
  email: string;
  password: string;
  acceptance: boolean;
  device_id?: string;
  name: string;
  social_login?: boolean;
}

export class PasswordRecoverySendCodeDto {
  email: string;
}

export class PasswordRecoveryCodeConfirmDto {
  email: string;
  temporary_code: string;
}

export class PasswordRecoveryConfirmDto {
  email: string;
  temporary_code: string;
  password: string;
}
