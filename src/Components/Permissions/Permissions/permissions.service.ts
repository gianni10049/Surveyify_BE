import { forwardRef, Inject, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, UpdateWriteOpResult } from "mongoose";
import {
  PermissionAccountAssignDto,
  PermissionAccountControlDto,
  PermissionControlDto,
  PermissionControlSuperUserDto,
  PermissionCreateDto,
  PermissionDeleteDto,
  PermissionDestroyDto,
  PermissionDto,
  PermissionGetDto,
  PermissionsListDto,
  PermissionUpdateDto
} from "./permissions.dto";
import { UtilsService } from "../../../Libs/Utils/Utils.service";
import { QueryOptionsDto } from "../../Common/common.dto";
import { Permissions } from "./permissions.schema";
import { AccountsService } from "../../Accounts/Accounts/accounts.service";

@Injectable()
export class PermissionsService {
  constructor(
    @InjectModel(Permissions.name) private permissionsDataModel: Model<Permissions>,
    @Inject(forwardRef(() => AccountsService))
    private accountsService: AccountsService,
    private utilsService: UtilsService
  ) {
  }

  /*** PERMISSIONS CRUD ***/

  /**
   * @fn get
   * @description Get a permission by data
   * @note This method is used to get a permission by data
   * @param data
   * @param options
   */
  async get(data: PermissionGetDto = {}, options: QueryOptionsDto = {}): Promise<PermissionDto> {
    return this.permissionsDataModel.findOne(
      {
        ...data,
        deletedAt: null,
        active: true
      }
    )
      .limit(options?.limit).skip(this.utilsService.offsetCalculation(options.page, options.limit)).sort(options?.sort).exec();
  }

  /**
   * @fn list
   * @description List all permissions
   * @note This method is used to list all permissions
   * @param data
   * @param options
   */
  async list(data: PermissionsListDto = {}, options: QueryOptionsDto = {}): Promise<PermissionDto[]> {
    return this.permissionsDataModel.find({
      ...data,
      deletedAt: null,
      active: true
    }, {
      password: 0,
      device_id: 0,
      temporary_code_recovery: 0,
      code_recovery_try: 0
    })
      .limit(options?.limit)
      .skip(this.utilsService.offsetCalculation(options.page, options.limit))
      .sort(options?.sort)
      .exec();
  }

  /**
   * @fn create
   * @description Create a permission
   * @note This method is used to create a permission
   * @param data
   */
  async create(data: PermissionCreateDto): Promise<PermissionDto> {
    return await this.permissionsDataModel.create(data);
  }

  /**
   * @fn update
   * @description Update a permission
   * @note This method is used to update a permission
   * @param data
   * @param update
   */
  async update(data: PermissionGetDto, update: PermissionUpdateDto): Promise<PermissionDto> {
    return this.permissionsDataModel.findOneAndUpdate(data, update, {
      new: true
    });
  }

  /**
   * @fn delete
   * @description Delete a permission
   * @note This method is used to delete a permission
   * @param data
   */
  async delete(data: PermissionDeleteDto): Promise<UpdateWriteOpResult> {
    return this.permissionsDataModel.updateMany(data, { deletedAt: new Date() });
  }

  /**
   * @fn destroy
   * @description Destroy a permission
   * @note This method is used to destroy a permission
   * @param data
   */
  async destroy(data: PermissionDestroyDto = {}): Promise<void> {
    await this.permissionsDataModel.deleteMany(data);
  }

  /**
   * @fn reset
   * @description Reset all permissions
   * @note This method is used to reset all permissions
   */
  async reset(): Promise<void> {
    await this.permissionsDataModel.deleteMany({});
  }


  /*** PERMISSIONS CONTROL ***/

  /**
   * @fn havePermission
   * @description Check if a account has a permission
   * @note This method is used to check if a account has a permission
   * @param data
   */
  async havePermission(data: PermissionControlDto): Promise<boolean> {
    const { account, key } = data;

    if (!account || !key) return false;

    const permission_data = await this.get({ key });

    if (!permission_data) {
      throw new Error("PERMISSION_NOT_FOUND");
    }

    return await this.isSuperUser({
        account
      }) ||
        await this.accountHavePermission({
        account,
        permission: permission_data
      }) ||
      await this.groupHavePermission({
        account,
        permission: permission_data
      });
  }

  /**
   * @fn isSuperUser
   * @description Check if a account is a superuser
   * @note This method is used to check if a account is a superuser
   * @param data
   */
  async isSuperUser(data: PermissionControlSuperUserDto): Promise<boolean> {
    const { account } = data;

    return account.groups_permissions.some(p => {
      return p?.superuser && p.active && !p.deletedAt;
    });
  }

  /**
   * @fn accountHavePermission
   * @description Check if a account has a permission
   * @note This method is used to check if a account has a permission
   * @param data
   */
  async accountHavePermission(data: PermissionAccountControlDto): Promise<boolean> {
    const { account, permission } = data;

    if (!account || !permission) return false;

    return account.permissions.some(p => {
      return p._id.toString() === permission._id.toString() && permission.active && !permission.deletedAt;
    });
  }

  /**
   * @fn groupHavePermission
   * @description Check if a group has a permission
   * @note This method is used to check if a group has a permission
   * @param data
   */
  async groupHavePermission(data: PermissionAccountControlDto): Promise<boolean> {
    const { account, permission } = data;

    if (!account || !permission) return false;

    for (const group of account.groups_permissions) {
      if (!group.active || group.deletedAt) continue;
      return group.permissions.some((p) => {
        return p._id.toString() === permission._id.toString() && p.active && !p.deletedAt;
      });
    }

    return false;
  }

  /*** PERMISSIONS ASSIGN ***/

  /**
   * @fn assignPermissions
   * @description Assign permissions to a account
   * @note This method is used to assign permissions to a account
   * @param data
   */
  async assignPermissions(data: PermissionAccountAssignDto): Promise<boolean> {
    const { account_uuid, keys } = data;

    if (!account_uuid || !keys) return;

    const permissions_data = await this.list({
      key: { $in: keys }
    });

    if (!permissions_data) {
      throw new Error("PERMISSION_NOT_FOUND");
    }

    await this.accountsService.update({
      _id: account_uuid
    }, {
      permissions: permissions_data.map(p => p._id)
    })

    return true;
  }

}
