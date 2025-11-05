import { Command, Option } from "nestjs-command";
import { Injectable } from "@nestjs/common";
import { AccountsService } from "./Accounts/accounts.service";
import { faker } from "@faker-js/faker";
import * as bcrypt from "bcrypt";


@Injectable()
export class AccountsCommands {
  constructor(
    private readonly accountsService: AccountsService,
  ) {
  }

  @Command({ command: "seed:accounts", describe: "Seed accounts" })
  async create(
    @Option({
      name: "reset",
      describe: "Reset the accounts collection before seeding",
      type: "boolean",
      alias: "r",
      default: false
    }) reset: boolean,
    @Option({
      name: "limit",
      describe: "Seed only the specified number of accounts",
      type: "number",
      alias: "l"
    }) limit: number = 100
  ) {

    if (reset) {
      await this.accountsService.destroy();
    }

    const hashedPassword = await bcrypt.hash("Test123!", 5);


    for (let i = 0; i < limit; i++) {
      const sex = faker.person.sexType();

      await this.accountsService.create({
        name: faker.person.firstName(sex),
        surname: faker.person.lastName(sex),
        sex,
        birthday_date: faker.date.past({
          years: 18
        }),
        email: faker.internet.email(),
        password: hashedPassword,
        device_id: faker.phone.imei(),
        social_login: false,
        profile_pic: faker.image.urlPicsumPhotos(),
      });


    }
  }
}
