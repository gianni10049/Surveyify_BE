import {
  CountriesListInputGql,
  CountriesModel,
  CountryCreateInputGql,
  CountryGetInputGql,
  CountryUpdateInputGql
} from "./countries.model";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { CountriesService } from "./countries.service";
import { MediaModel } from "../Media/media.model";
import {
  CountriesListInputDto,
  CountryCreateInputDto,
  CountryDto,
  CountryGetInputDto,
  CountryUpdateInputDto
} from "./countries.dto";

@Resolver(() => CountriesModel)
export class CountriesResolvers {
  constructor(
    private countriesService: CountriesService
  ) {
  }

  @Query(() => CountriesModel)
  async countryGet(@Args("data", { type: () => CountryGetInputGql }) data: CountryGetInputDto): Promise<CountryDto> {
    return this.countriesService.get(data);
  }

  @Query(() => [CountriesModel])
  async countriesList(@Args("data", { type: () => CountriesListInputGql }) data: CountriesListInputDto): Promise<CountryDto[]> {
    return this.countriesService.list(data);
  }

  @Mutation(() => CountriesModel)
  async countryCreate(@Args("data", { type: () => CountryCreateInputGql }) data: CountryCreateInputDto): Promise<CountryDto> {
    return this.countriesService.create(data);
  }

  @Mutation(() => MediaModel)
  async countryUpdate(@Args("data", { type: () => CountryGetInputGql }) data: CountryGetInputDto, @Args("update", { type: () => CountryUpdateInputGql }) update: CountryUpdateInputDto): Promise<CountryDto> {
    return this.countriesService.update(data, update);
  }
}
