import { Query, Resolver } from "@nestjs/graphql";
import { CommonService } from "./common.service";

@Resolver()
export class CommonResolvers {
  constructor(
    private commonService: CommonService,
  ) {
  }

  @Query(() => String)
  async getVersion(): Promise<string> {
    return this.commonService.getVersion();
  }

}
