import { Types } from "mongoose";
import { PermissionDto } from "../Permissions/permissions.dto";

export class PermissionGroupDto {
  readonly _id: Types.ObjectId;
  key: string;
  description: string;
  permissions: PermissionDto[];
  superuser: boolean;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export class PermissionGroupGetDto {
  _id?: Types.ObjectId;
  key?: string;
}

export class PermissionsGroupsListDto {
  permission?: Types.ObjectId;
  superuser?: boolean;
}

export class PermissionsGroupsListByIdsDto {
  _id?: Types.ObjectId[];
}

export class PermissionGroupCreateDto {
  key: string;
  description?: string;
  permissions?: Types.ObjectId[];
  superuser?: boolean;
  active?: boolean;
}

export class PermissionGroupUpdateDto {
  description?: string;
  permissions?: Types.ObjectId[];
  superuser?: boolean;
  active?: boolean;
  updatedAt?: Date;
}

export class PermissionGroupDeleteDto {
  _id?: Types.ObjectId;
  key?: string;
}

export class PermissionGroupDestroyDto {
  _id?: Types.ObjectId;
  key?: string;
}
