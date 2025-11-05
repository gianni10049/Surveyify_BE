import { Types } from "mongoose";
import { AccountDto } from "../../Accounts/Accounts/accounts.dto";

export class PermissionDto {
  readonly _id: Types.ObjectId;
  key: string;
  description: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export class PermissionGetDto {
  _id?: Types.ObjectId;
  key?: string;
}

export class PermissionsListDto {}

export class PermissionCreateDto {
  key: any;
  description?: string;
  active?: boolean;
}

export class PermissionUpdateDto {
  description?: string;
  active?: boolean;
  updatedAt?: Date;
}

export class PermissionDeleteDto {
  _id: Types.ObjectId;
}

export class PermissionDestroyDto {}


export class PermissionControlDto {
  account: AccountDto;
  key: string;
}

export class PermissionControlSuperUserDto {
  account: AccountDto;
}

export class PermissionAccountControlDto {
  account: AccountDto;
  permission: PermissionDto;
}

export class PermissionAccountAssignDto {
  account_uuid: Types.ObjectId;
  keys: string[];
}

export class checkPermissionsDto {
  account_data: AccountDto;
  permissions: string[];
}
