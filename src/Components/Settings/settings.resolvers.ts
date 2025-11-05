import { Args, Query, Resolver } from "@nestjs/graphql";
import { SettingDto, SettingGetInputDto } from "./settings.dto";
import { SettingsService } from "./settings.service";
import { SettingGetInputGql, SettingsModel } from "./settings.model";

@Resolver()
export class SettingsResolvers {
  constructor(
    private readonly settingsService: SettingsService
  ) {
  }

  @Query(() => SettingsModel)
  async getSetting(
    @Args("data", { type: () => SettingGetInputGql }) data: SettingGetInputDto)
    : Promise<SettingDto> {
    return this.settingsService.get(data);
  }


}
