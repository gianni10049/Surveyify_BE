import { Module } from "@nestjs/common";
import { S3Service } from "./S3.service";
import { S3Seeder } from "./S3.commands";


@Module({
  imports: [],
  providers: [S3Service, S3Seeder],
  exports: [S3Service, S3Seeder]
})
export class S3Module {}
