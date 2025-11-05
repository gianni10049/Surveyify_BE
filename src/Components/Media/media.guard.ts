import { CanActivate, ExecutionContext, Injectable, mixin, Type } from "@nestjs/common";
import { UtilsService } from "../../Libs/Utils/Utils.service";
import { GqlExecutionContext } from "@nestjs/graphql";
import { MediaService } from "./media.service";

export const MediaGuard = (path: string): Type<CanActivate> => {
  @Injectable()
  class MediaGuardMixin implements CanActivate {

    constructor(
      private mediaService: MediaService,
      private utilsService: UtilsService
    ) {
    }

    async canActivate(context: ExecutionContext): Promise<boolean> {
      const ctx = GqlExecutionContext.create(context);
      const args = ctx.getArgs();

      const data = this.utilsService.getDataFromPath(args, path);

      if (!data) {
        throw new Error("COPY_PARAMS_NOT_FOUND");
      }

      ctx.getContext().req.media = await this.mediaService.get(data);

      return true;
    }
  }


  return mixin(MediaGuardMixin);
};
