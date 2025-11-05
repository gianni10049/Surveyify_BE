import { Command, Option } from "nestjs-command";
import { Injectable } from "@nestjs/common";
import { SettingsService } from "./settings.service";


@Injectable()
export class SettingsCommands {
  constructor(
    private readonly settingService: SettingsService
  ) {
  }

  @Command({ command: "seed:settings", describe: "Seed settings" })
  async create(
    @Option({
      name: "reset",
      describe: "Reset the settings collection before seeding",
      type: "boolean",
      alias: "r",
      default: false
    }) reset: boolean,
  ) {

    if (reset) {
      await this.settingService.destroy();
    }

    let settings_rows = {};
    try {
      settings_rows = await import(`./files/settings.json`);
    } catch (e) {
      console.log(`Error reading file settings.json`);
    }

    for (const section in settings_rows) {
      if (section === "default") continue;
      await this.settingService.create({
        key: section,
        value: settings_rows[section].value,
        section: settings_rows[section].section,
        label: settings_rows[section].label,
        description: settings_rows[section].description,
        type: settings_rows[section].type,
        editable: settings_rows[section].editable,
        options: settings_rows[section].options,
      });
    }

  }
}
