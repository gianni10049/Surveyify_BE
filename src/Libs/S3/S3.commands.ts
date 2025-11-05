import { Command } from "nestjs-command";
import { Injectable } from "@nestjs/common";
import { S3Service } from "./S3.service";


@Injectable()
export class S3Seeder {
  constructor(
    private readonly s3Service: S3Service
  ) {
  }

  @Command({ command: "s3:fill", describe: "Seed s3" })
  async create() {
    console.log("Seeding S3");
  }

  @Command({ command: "s3:test", describe: "Seed s3" })
  async test() {

    const file = Buffer.from(JSON.stringify([
      {
        "name": "test",
        "age": 23
      },
      {
        "name": "test2",
        "age": 24
      }
    ]));

    await this.s3Service.upload("test.json", file);

  }
}
