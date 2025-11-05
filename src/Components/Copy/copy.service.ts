import { Injectable } from "@nestjs/common";
import { CopyModel } from "./copy.model";
import { InjectModel } from "@nestjs/mongoose";
import { Copy } from "./copy.schema";
import { Model, UpdateWriteOpResult } from "mongoose";
import {
  CopyCreateInputDto,
  CopyDestroyDto,
  CopyDto,
  CopyGetInputDto,
  CopyListInputDto,
  CopyUpdateInputDto
} from "./copy.dto";
import { UtilsService } from "../../Libs/Utils/Utils.service";
import { ValidateCopySearchData } from "./copy.decorator";

@Injectable()
export class CopyService {
  constructor(
    @InjectModel(Copy.name) private copyModel: Model<CopyModel>,
    private utilsService: UtilsService
  ) {
  }


  @ValidateCopySearchData()
  async get(data: CopyGetInputDto): Promise<CopyDto> {
    const result = await this.copyModel.findOne({
      _id: data._id
    });

    if(!result) {
      throw new Error("COPY_NOT_FOUND");
    }

    return result;
  }

  async list(data: CopyListInputDto): Promise<CopyDto[]> {
    return this.copyModel.find(data);
  }

  async create(data: CopyCreateInputDto): Promise<CopyDto> {

    const copy = await this.copyModel.findOne({key: data.key, lang: data.lang});

    if(copy) {
      throw new Error("KEY_LANG_ALREADY_EXISTS");
    }

    return this.copyModel.create(data);
  }

  @ValidateCopySearchData()
  async update(data: CopyGetInputDto, update: CopyUpdateInputDto): Promise<CopyDto> {
    return this.copyModel.findOneAndUpdate(data, this.utilsService.cleanObject({
      ...update,
      updatedAt: new Date()
    }), { new: true });

  }

  @ValidateCopySearchData()
  async delete(data: CopyListInputDto | CopyGetInputDto): Promise<UpdateWriteOpResult> {
    return this.copyModel.updateMany(data, { deletedAt: new Date() });
  }

  async destroy(data: CopyDestroyDto = {}): Promise<void> {

    const find = (data) ? { lang: data.lang } : {};

    await this.copyModel.deleteMany(find);
  }

}
