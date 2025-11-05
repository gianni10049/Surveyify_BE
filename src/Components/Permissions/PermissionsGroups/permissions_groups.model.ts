import { Field, ObjectType } from "@nestjs/graphql";
import { Types } from "mongoose";

@ObjectType()
export class PermissionsGroupsModel {
  @Field(() => String)
  _id?: Types.ObjectId;

  @Field(() => String, { nullable: false })
  key: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => [String], { nullable: true })
  permissions?: [Types.ObjectId];

  @Field(() => Boolean, { nullable: true, defaultValue: false })
  superuser?: boolean;

  @Field(() => Boolean, { nullable: true, defaultValue: true })
  active?: boolean;
}
