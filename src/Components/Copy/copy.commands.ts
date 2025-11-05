import { Command, Option } from "nestjs-command";
import { Injectable } from "@nestjs/common";
import { CopyService } from "./copy.service";
import { CopyLang } from "./copy.dto";


@Injectable()
export class CopySeeder {
  constructor(
    private readonly copyService: CopyService
  ) {
  }

  @Command({ command: "seed:copy", describe: "Seed copy" })
  async create(
    @Option({
      name: "reset",
      describe: "Reset the copy collection before seeding",
      type: "boolean",
      alias: "r",
      default: false
    }) reset: boolean,
   @Option({
      name: "lang",
      describe: "Seed only the specified language",
      type: "string",
      alias: "l",
    }) langToUpdate: string
  ) {

    if (reset && !langToUpdate) {
      await this.copyService.destroy();
    }

    for (const lang of Object.values(CopyLang)) {

      if(langToUpdate && lang !== langToUpdate) {
        continue;
      }

      if(reset) {
        console.log(`Emptying ${lang} copy`);
        await this.copyService.destroy({lang});
      }

      console.log(`Seeding ${lang} copy`);

      let jsonRows = {};
      try {
        jsonRows = await import(`./files/${lang}.seed.json`);
      } catch (e) {
        console.log(`Error reading file ${lang}.seed.json`);
      }

      for (const section in jsonRows) {

        for (const key in jsonRows[section]) {

          try {
            await this.copyService.create({
              key: `${section}_${key}`,
              lang,
              value: jsonRows[section][key].value,
              title: jsonRows[section][key].title,
              description: jsonRows[section][key].description,
              active: true,
            });
          } catch (e) {
          }
        }
      }
    }
  }
}
