import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import {
  SettingCreateInputDto,
  SettingDeleteDto,
  SettingDestroyDto,
  SettingGetInputDto,
  SettingListInputDto,
  SettingUpdateInputDto
} from "./settings.dto";
import { Setting } from "./settings.schema";
import { Model, UpdateWriteOpResult } from "mongoose";
import { UtilsService } from "../../Libs/Utils/Utils.service";
import { QueryOptionsDto } from "../Common/common.dto";

@Injectable()
export class SettingsService {
  constructor(
    @InjectModel(Setting.name) private settingsDataModel: Model<Setting>,
    private utilsService: UtilsService
  ) {
  }

  /*** CRUD ***/

  /**
   * @fn get
   * @description Get function
   * @note: This function is used to get a single setting
   * @param data
   */
  async get(data: SettingGetInputDto): Promise<Setting> {
    return await this.settingsDataModel.findOne(
      {
        ...data,
        deletedAt: null,
        active: true
      }
    ).exec();
  }

  /**
   * @fn getValue
   * @description Get function
   * @note: This function is used to get a single setting value
   * @param data
   */
  async getValue(data: SettingGetInputDto): Promise<any> {
    const setting = await this.settingsDataModel.findOne(
      {
        ...data,
        deletedAt: null,
        active: true
      }
    ).exec();

    return setting.value;
  }

  /**
   * @fn list
   * @description List function
   * @note: This function is used to get a list of settings
   * @param data
   * @param options
   */
  async list(data: SettingListInputDto = {}, options: QueryOptionsDto = {}): Promise<Setting[]> {
    return await this.settingsDataModel.find({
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
   * @description Create function
   * @note: This function is used to create a new setting
   * @param data
   */
  async create(data: SettingCreateInputDto): Promise<Setting> {
    return await this.settingsDataModel.create(data);
  }

  /**
   * @fn update
   * @description Update function
   * @note: This function is used to update an account
   * @param data
   * @param update
   */
  async update(data: SettingGetInputDto, update: SettingUpdateInputDto): Promise<Setting> {
    return this.settingsDataModel.findOneAndUpdate(data, update, {
      new: true
    });
  }

  /**
   * @fn delete
   * @description Delete function
   * @note: This function is used to delete an account
   * @param data
   */
  async delete(data: SettingDeleteDto): Promise<UpdateWriteOpResult> {
    return this.settingsDataModel.updateMany(data, { deletedAt: new Date() });
  }

  /**
   * @fn destroy
   * @description Destroy function
   * @note: This function is used to destroy an account
   * @param data
   */
  async destroy(data: SettingDestroyDto = {}): Promise<void> {
    await this.settingsDataModel.deleteMany(data);
  }

}
