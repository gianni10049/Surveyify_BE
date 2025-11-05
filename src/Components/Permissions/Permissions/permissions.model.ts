import { Field, ObjectType } from "@nestjs/graphql";
import { Types } from "mongoose";

@ObjectType()
export class PermissionsModel {
  @Field(() => String)
  _id?: Types.ObjectId;

  @Field(() => String, { nullable: false })
  key: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => Boolean, { nullable: true, defaultValue: true })
  active?: boolean;
}
