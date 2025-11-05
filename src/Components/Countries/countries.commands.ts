import { Command, Option } from "nestjs-command";
import { Injectable } from "@nestjs/common";
import { CountriesService } from "./countries.service";
import axios from "axios";


@Injectable()
export class CountriesSeeder {
  constructor(
    private readonly countriesService: CountriesService
  ) {
  }

  @Command({ command: "seed:countries", describe: "Seed countries" })
  async create(
    @Option({
      name: "reset",
      describe: "Reset the countries collection",
      type: "boolean",
      alias: "r",
      default: false
    }) reset: boolean
  ) {

    if (reset) {
      await this.countriesService.destroy();
    }

    const countries_data = await axios.get("https://restcountries.com/v3.1/all");

    for (const country of countries_data?.data) {

      const name = country?.name?.common;
      const dial_code = country?.idd?.root + country?.idd?.suffixes?.[0];
      const flag = country?.flags?.svg;

      if (!name || !dial_code || !flag) continue;

      await this.countriesService.create({
        name,
        dial_code,
        flag
      });
    }

  }
}
