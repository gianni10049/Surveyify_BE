import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { GqlExecutionContext } from "@nestjs/graphql";
import { CopyGetInputDto } from "./copy.dto";

export const CopyData = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    return GqlExecutionContext.create(ctx).getContext().req.copy;
  }
);

export function ValidateCopySearchData(): MethodDecorator {

  const validateCopySearch = async (data: CopyGetInputDto, propertyKey: string): Promise<CopyGetInputDto> => {

    if (!data) {
      throw new Error("COPY_GET_INVALID_PARAMS, Function: " + propertyKey);
    }

    if (data._id) {
      return {
        _id: data._id
      };
    }

    if (data.key && data.lang) {
      return {
        key: data.key,
        lang: data.lang
      };
    }

    throw new Error("COPY_GET_INVALID_PARAMS, Function: " + propertyKey);
  };

  return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {

    const originalMethod = descriptor.value;
    descriptor.value = async function(...args: any[]) {

      const validatedParams = await validateCopySearch(args[0], propertyKey);

      if (!validatedParams) {
        throw new Error("COPY_GET_INVALID_PARAMS");
      }

      return await originalMethod.apply(this, [validatedParams, ...args.slice(1)]);
    };
    return descriptor;
  };
}
