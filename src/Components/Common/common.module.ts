import { Module } from "@nestjs/common";
import { CommonService } from "./common.service";
import { CommonResolvers } from "./common.resolvers";
import { CommonController } from "./common.controller";

@Module({
  controllers: [CommonController],
  providers: [CommonService, CommonResolvers],
  imports: [],
  exports: [CommonService]
})

export class CommonModule {
}
