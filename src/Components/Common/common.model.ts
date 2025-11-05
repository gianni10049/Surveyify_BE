import { Field, InputType, ObjectType } from "@nestjs/graphql";
import { AccountsModel } from "../Accounts/Accounts/accounts.model";

@InputType()
export class QueryOptionsGql {

  @Field({ nullable: true })
  readonly limit?: number;

  @Field({ nullable: true })
  readonly offset?: number;

  @Field({ nullable: true })
  readonly sort?: string;

  @Field({ nullable: true })
  readonly filter?: string;
}

@ObjectType()
export class CommonResponseGql {
  @Field()
  response: string;

  @Field()
  responseStatus: boolean;

  @Field({ nullable: true})
  token?: string;

  @Field({ nullable: true})
  refreshToken?: string;

  @Field({ nullable: true})
  new_uuid?: string;

  @Field({ nullable: true})
  account?: AccountsModel;
}
