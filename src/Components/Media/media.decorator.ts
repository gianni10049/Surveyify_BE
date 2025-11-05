import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { GqlExecutionContext } from "@nestjs/graphql";
import { MediaGetInputDto } from "./media.dto";

export const MediaData = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    return GqlExecutionContext.create(ctx).getContext().req.media;
  }
);

export function ValidateMediaSearchData(): MethodDecorator {

  const validateMediaSearch = async (data: MediaGetInputDto, propertyKey: string): Promise<MediaGetInputDto> => {

    if (!data) {
      throw new Error("MEDIA_VALIDATION_FAILED on: " + propertyKey);
    }

    if (data._id) {
      return {
        _id: data._id
      };
    }

    if (data.key) {
      return {
        key: data.key,
      };
    }

    throw new Error("MEDIA_VALIDATION_FAILED, Function: " + propertyKey);
  };

  return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {

    const originalMethod = descriptor.value;
    descriptor.value = async function(...args: any[]) {
      const validatedParams = await validateMediaSearch(args[0], propertyKey);

      if (!validatedParams) {
        throw new Error("MEDIA_GET_INVALID_PARAMS");
      }

      return await originalMethod.apply(this, [validatedParams, ...args.slice(1)]);
    };
    return descriptor;
  };
}
