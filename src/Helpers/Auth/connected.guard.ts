import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { GqlExecutionContext } from "@nestjs/graphql";
import { TokenService } from "../../Libs/Token/Token.service";
import { AccountsService } from "../../Components/Accounts/Accounts/accounts.service";
import { Reflector } from "@nestjs/core";
import { Connected } from "./roles.decorator";

@Injectable()
export class ConnectedGuard implements CanActivate {
  constructor(
    private tokenService: TokenService,
    private accountsService: AccountsService,
    private reflector: Reflector
  ) {
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const need_connected = this.reflector.get(Connected, context.getHandler());

    if (!need_connected) {
      return true;
    }

    const ctx = GqlExecutionContext.create(context);

    // VERIFY TOKEN
    const token = await this.getToken(ctx);

    // VERIFY TOKEN INFO
    const account_data_by_token = await this.tokenService.verifyToken({ token });

    const account_data = await this.accountsService.get({
      _id: account_data_by_token?._id
    });

    // SET UPDATED USER AND RETURN
    if (!account_data || !account_data.active || account_data?.deletedAt) {
      throw new Error("Permesso negato.");
    }

    ctx.getContext().req.user = account_data;

    return true;
  }

  /**
   * @fn getToken
   * @desc Get token from context
   * @note This method is used to get the token from the context
   * @param ctx
   */
  async getToken(ctx: GqlExecutionContext): Promise<string> {
    const bearer = ctx.getContext()?.req?.headers?.authorization;

    if (!bearer) {
      throw new Error("Permesso negato.");
    }

    // VERIFY TOKEN
    const token = bearer.split(" ")[0] === "Bearer"
      ? bearer.split(" ")[1]
      : null;

    if (!token) {
      throw new Error("Permesso negato.");
    }

    return token;
  }

}
