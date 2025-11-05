import { CanActivate, ExecutionContext, Injectable, mixin, Type } from "@nestjs/common";
import { UtilsService } from "../../Libs/Utils/Utils.service";
import { GqlExecutionContext } from "@nestjs/graphql";
import { CopyService } from "./copy.service";

export const CopyGuard = (path: string): Type<CanActivate> => {
  @Injectable()
  class CopyGuardMixin implements CanActivate {

    constructor(
      private copyService: CopyService,
      private utilsService: UtilsService,
    ) {
    }

    async canActivate(context: ExecutionContext): Promise<boolean> {
      const ctx = GqlExecutionContext.create(context);
      const args = ctx.getArgs();

      const data = this.utilsService.getDataFromPath(args, path);

      if (!data) {
        throw new Error("COPY_PARAMS_NOT_FOUND");
      }

      ctx.getContext().req.copy = await this.copyService.get(data);

      return true;
    }
  }


  return mixin(CopyGuardMixin);
}
