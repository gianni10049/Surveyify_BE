import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, UpdateWriteOpResult } from "mongoose";
import { UtilsService } from "../../../Libs/Utils/Utils.service";
import { QueryOptionsDto } from "../../Common/common.dto";
import { PermissionsGroups } from "./permissions_groups.schema";
import {
  PermissionGroupCreateDto,
  PermissionGroupDeleteDto,
  PermissionGroupDestroyDto,
  PermissionGroupGetDto,
  PermissionGroupUpdateDto,
  PermissionsGroupsListByIdsDto,
  PermissionsGroupsListDto
} from "./permissions_groups.dto";

@Injectable()
export class PermissionsGroupsService {
  constructor(
    @InjectModel(PermissionsGroups.name) private permissionsGroupsDataModel: Model<PermissionsGroups>,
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
  async get(data: PermissionGroupGetDto = {}, options: QueryOptionsDto = {}): Promise<PermissionsGroups> {
    return this.permissionsGroupsDataModel.findOne(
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
  async list(data: PermissionsGroupsListDto = {}, options: QueryOptionsDto = {}): Promise<PermissionsGroups[]> {
    return this.permissionsGroupsDataModel.find({
      ...data,
      deletedAt: null,
      active: true
    })
      .limit(options?.limit)
      .skip(this.utilsService.offsetCalculation(options.page, options.limit))
      .sort(options?.sort)
      .exec();
  }

  /**
   * @fn listByIds
   * @description List all permissions by ids
   * @note This method is used to list all permissions by ids
   * @param data
   * @param options
   */
  async listByIds(data: PermissionsGroupsListByIdsDto = {}, options: QueryOptionsDto = {}): Promise<PermissionsGroups[]> {
    return await this.permissionsGroupsDataModel.find({
      _id: { $in: data._id },
      deletedAt: null,
      active: true
    })
      .sort(options?.sort)
      .exec();
  }

  /**
   * @fn create
   * @description Create a permission
   * @note This method is used to create a permission
   * @param data
   */
  async create(data: PermissionGroupCreateDto): Promise<PermissionsGroups> {
    return await this.permissionsGroupsDataModel.create(data);
  }

  /**
   * @fn update
   * @description Update a permission
   * @note This method is used to update a permission
   * @param data
   * @param update
   */
  async update(data: PermissionGroupGetDto, update: PermissionGroupUpdateDto): Promise<PermissionsGroups> {
    return this.permissionsGroupsDataModel.findOneAndUpdate(data, update, {
      new: true
    });
  }

  /**
   * @fn delete
   * @description Delete a permission
   * @note This method is used to delete a permission
   * @param data
   */
  async delete(data: PermissionGroupDeleteDto): Promise<UpdateWriteOpResult> {
    return this.permissionsGroupsDataModel.updateMany(data, { deletedAt: new Date() });
  }

  /**
   * @fn destroy
   * @description Destroy a permission
   * @param data
   */
  async destroy(data: PermissionGroupDestroyDto = {}): Promise<void> {
    await this.permissionsGroupsDataModel.deleteMany(data);
  }

  /**
   * @fn reset
   * @description Reset all permissions
   * @note This method is used to reset all permissions
   */
  async reset(): Promise<void> {
    await this.permissionsGroupsDataModel.deleteMany({});
  }

}
