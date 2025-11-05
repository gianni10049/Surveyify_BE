import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { UtilsModule } from "../../Libs/Utils/Utils.module";
import { SettingsService } from "./settings.service";
import { SettingsCommands } from "./settings.commands";
import { Setting, SettingsSchema } from "./settings.schema";
import { SettingsResolvers } from "./settings.resolvers";

@Module({
  controllers: [],
  providers: [SettingsService, SettingsCommands, SettingsResolvers],
  imports: [
    MongooseModule.forFeature([{ name: Setting.name, schema: SettingsSchema }]),
    UtilsModule
  ],
  exports: [SettingsService]
})
export class SettingsModule {
}
