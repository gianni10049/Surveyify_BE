import { Args, Mutation, Resolver } from "@nestjs/graphql";
import { TokenService } from "./Token.service";
import { AccountsService } from "../../Components/Accounts/Accounts/accounts.service";
import { CommonResponseGql } from "../../Components/Common/common.model";
import { CommonResponseDto } from "../../Components/Common/common.dto";

@Resolver(() => CommonResponseGql)
export class TokenResolvers {

  constructor(
    private tokenService: TokenService,
    private accountsService: AccountsService
  ) {}

  @Mutation(() => CommonResponseGql)
  async refreshToken(
    @Args("refreshToken", { type: () => String }) refreshToken: string
  ):Promise<CommonResponseDto> {

    const token_data = await this.tokenService.verifyRefreshToken({ refreshToken });

    if (!token_data) {
      throw new Error("Permesso negato.");
    }

    const account_data = await this.accountsService.get({ _id: token_data._id });

    if (!account_data) {
      throw new Error("Permesso negato.");
    }

    const token = await this.tokenService.createToken(account_data);
    const new_refresh_token = await this.tokenService.createRefreshToken(account_data);

    return {
      token,
      refreshToken: new_refresh_token,
      responseStatus: true,
      response: "success"
    }
  }
}
