import { Command, Option } from "nestjs-command";
import { Injectable } from "@nestjs/common";
import { MediaService } from "./media.service";


@Injectable()
export class MediaSeeder {
  constructor(
    private readonly mediaService: MediaService
  ) {
  }

  @Command({ command: "seed:media", describe: "Seed media" })
  async create(
    @Option({
      name: "reset",
      describe: "Reset the collection before seeding",
      type: "boolean",
      alias: "r",
      default: false
    }) reset: boolean
  ) {

    if (reset) {
      await this.mediaService.destroy();
    }

    console.log(`Seeding media`);

    let jsonRows = {};
    try {
      jsonRows = await import(`./files/seed.json`);
    } catch (e) {
      console.log(`Error reading file seed.json`);
    }

    for (const section in jsonRows) {

      for (const key in jsonRows[section]) {

        try {
          await this.mediaService.create({
            key: `${section}_${key}`,
            value: jsonRows[section][key].value,
            title: jsonRows[section][key].title,
            description: jsonRows[section][key].description,
            active: true
          });
        } catch (e) {
        }
      }
    }
  }
}
