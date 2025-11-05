import { Injectable } from "@nestjs/common";
import { MediaModel } from "./media.model";
import { InjectModel } from "@nestjs/mongoose";
import { Media } from "./media.schema";
import { Model, UpdateWriteOpResult } from "mongoose";
import {
  MediaCreateInputDto,
  MediaDestroyDto,
  MediaDto,
  MediaGetInputDto,
  MediaListInputDto,
  MediaUpdateInputDto
} from "./media.dto";
import { UtilsService } from "../../Libs/Utils/Utils.service";
import { ValidateMediaSearchData } from "./media.decorator";

@Injectable()
export class MediaService {
  constructor(
    @InjectModel(Media.name) private mediaModel: Model<MediaModel>,
    private utilsService: UtilsService
  ) {
  }

  @ValidateMediaSearchData()
  async get(data: MediaGetInputDto): Promise<MediaDto> {
    const result = await this.mediaModel.findOne(data);

    if (!result) {
      throw new Error("MEDIA_NOT_FOUND");
    }

    return result;
  }

  async list(data: MediaListInputDto = {}): Promise<MediaDto[]> {
    return this.mediaModel.find({ ...data, deletedAt: null });
  }

  async create(data: MediaCreateInputDto): Promise<MediaDto> {

    const media = await this.mediaModel.findOne({ key: data.key });

    if (media) {
      throw new Error("KEY_LANG_ALREADY_EXISTS");
    }

    return this.mediaModel.create(data);
  }

  @ValidateMediaSearchData()
  async update(data: MediaGetInputDto, update: MediaUpdateInputDto): Promise<MediaDto> {
    return this.mediaModel.findOneAndUpdate(data, this.utilsService.cleanObject({
      ...update,
      updatedAt: new Date()
    }), { new: true });
  }

  @ValidateMediaSearchData()
  async delete(data: MediaGetInputDto | MediaListInputDto): Promise<UpdateWriteOpResult> {
    return this.mediaModel.updateMany(data, { deletedAt: new Date() });
  }

  async destroy(data: MediaDestroyDto = {}): Promise<void> {
    await this.mediaModel.deleteMany(data);
  }

}
