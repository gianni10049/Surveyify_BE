import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { Observable } from "rxjs";
import { tap } from "rxjs/operators";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Logs } from "./logs.schema";
import { GqlExecutionContext } from "@nestjs/graphql";

@Injectable()
export class GraphqlInterceptor implements NestInterceptor {

  constructor(
    @InjectModel(Logs.name) private LogsDataModel: Model<Logs>
  ) {}

  async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<any>> {

    if(process.env.GRAPHQL_LOGS === "OFF") return next.handle();

    const ctx = GqlExecutionContext.create(context);
    const className = ctx.getClass().name;
    const actionName = ctx.getHandler().name;
    const args = ctx.getArgs();
    const user = ctx.getContext()?.req?.user;


    return next
      .handle()
      .pipe(
        tap(async (response) => {
            await this.LogsDataModel.create({
              user: user?._id,
              module: className,
              action: actionName,
              data: {
                user,
                args,
                response
              },
              createdAt: new Date(),
              updatedAt: new Date()
            });
          }
        )
      );
  }
}