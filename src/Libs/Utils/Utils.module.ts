import { Module } from "@nestjs/common";
import { UtilsService } from "./Utils.service";

@Module({
  controllers: [],
  providers: [UtilsService],
  imports: [],
  exports: [UtilsService]
})
export class UtilsModule {}
