import {
  AccountsModel,
  LoginGql,
  PasswordRecoveryConfirmGql,
  PasswordRecoverySendCodeConfirmGql,
  PasswordRecoverySendCodeGql, RegistrationGql
} from "./accounts.model";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { AccountsService } from "./accounts.service";
import { Connected, User } from "../../../Helpers/Auth/roles.decorator";
import { CommonResponseGql } from "../../Common/common.model";
import { CommonResponseDto } from "../../Common/common.dto";
import { Account } from "./accounts.schema";
import {
  LoginDto,
  PasswordRecoveryCodeConfirmDto,
  PasswordRecoveryConfirmDto,
  PasswordRecoverySendCodeDto, RegistrationDto
} from "./accounts.dto";

@Resolver(() => AccountsModel)
export class AccountsResolvers {
  constructor(
    private accountService: AccountsService
  ) {}

  @Query(() => AccountsModel)
  @Connected(true)
  async getMe(
    @User() user: any
  ): Promise<Account> {
    return await this.accountService.get({
      _id: user._id
    });
  }

  // ************************** AUTH ************************** //

  @Query(() => CommonResponseGql)
  async login(
    @Args("data", { type: () => LoginGql }) data: LoginDto
  ):Promise<CommonResponseDto> {
    return this.accountService.login(data);
  }

  // @Mutation(() => CommonResponseGql)
  async registration(
    @Args("data", { type: () => RegistrationGql }) data: RegistrationDto
  ) :Promise<CommonResponseDto> {
    return this.accountService.registration(data);
  }


  //************************** PASSWORD RECOVERY **************************//

  @Mutation(() => CommonResponseGql)
  async passwordRecoverySendCode(
    @Args("data", { type: () => PasswordRecoverySendCodeGql }) data: PasswordRecoverySendCodeDto
  ):Promise<CommonResponseDto> {
    return this.accountService.passwordRecoverySendCode(data);
  }

  @Mutation(() => CommonResponseGql)
  async passwordRecoveryCodeConfirm(
    @Args("data", { type: () => PasswordRecoverySendCodeConfirmGql }) data: PasswordRecoveryCodeConfirmDto
  ):Promise<CommonResponseDto> {
    return await this.accountService.passwordRecoveryCodeConfirm(data);
  }

  @Mutation(() => CommonResponseGql)
  async passwordRecoveryConfirm(
    @Args("data", { type: () => PasswordRecoveryConfirmGql }) data: PasswordRecoveryConfirmDto
  ):Promise<CommonResponseDto> {
    return await this.accountService.passwordRecoveryConfirm(data);
  }

}
