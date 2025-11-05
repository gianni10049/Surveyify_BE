import { Field, InputType, ObjectType } from "@nestjs/graphql";
import { Types } from "mongoose";

@ObjectType()
export class SettingsModel {
  @Field(() => String)
  _id?: Types.ObjectId;

  @Field(() => String)
  key?: string;

  @Field(() => String)
  value?: string;

  @Field(() => String, { nullable: true })
  label?: string;

  @Field(() => String)
  section?: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => String)
  type?: string;

  @Field(() => String, { nullable: true })
  options?: string;

  @Field(() => Boolean, { nullable: true, defaultValue: false })
  editable?: boolean;

  @Field(() => Boolean, { nullable: true, defaultValue: true })
  active?: boolean;

  @Field(() => Date, { nullable: true })
  createdAt?: Date;
}

@InputType()
export class SettingGetInputGql {
  @Field(() => String, { nullable: false })
  key: string;
}
