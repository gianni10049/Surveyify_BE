import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Countries } from "./countries.schema";
import { Model, UpdateWriteOpResult } from "mongoose";
import {
  CountriesListInputDto,
  CountryCreateInputDto,
  CountryDeleteInputDto,
  CountryDestroyDto,
  CountryDto,
  CountryGetInputDto,
  CountryUpdateInputDto
} from "./countries.dto";

@Injectable()
export class CountriesService {
  constructor(
    @InjectModel(Countries.name) private CountriesModel: Model<Countries>
  ) {
  }

  async get(data: CountryGetInputDto): Promise<CountryDto> {

    const result = await this.CountriesModel.findOne(data);

    if (!result) {
      throw new Error("COUNTRY_NOT_FOUND");
    }

    return result;
  }

  async list(data: CountriesListInputDto): Promise<CountryDto[]> {
    return this.CountriesModel.find(data);
  }

  async create(data: CountryCreateInputDto): Promise<CountryDto> {
    return await this.CountriesModel.create(data);
  }

  async update(data: CountryGetInputDto, update: CountryUpdateInputDto): Promise<CountryDto> {
    return this.CountriesModel.findOneAndUpdate(data, update, {
      new: true
    });
  }


  async delete(data: CountryDeleteInputDto = {}): Promise<UpdateWriteOpResult> {
    return this.CountriesModel.updateMany(data, { deletedAt: new Date() });
  }

  async destroy(data: CountryDestroyDto = {}): Promise<void> {
    await this.CountriesModel.deleteMany(data);
  }

}
