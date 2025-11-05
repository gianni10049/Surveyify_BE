import { Field, InputType, ObjectType } from "@nestjs/graphql";
import { Types } from "mongoose";

@ObjectType()
export class CopyModel {
  @Field(() => String)
  _id?: Types.ObjectId;

  @Field(() => String, { nullable: true })
  title?: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => String, { nullable: false })
  key: string;

  @Field(() => String, { nullable: false })
  value: string;

  @Field(() => String, { nullable: false })
  lang: string;

  @Field(() => Boolean, { nullable: false })
  active: boolean;

  @Field(() => Date, { nullable: false })
  createdAt: Date;

  @Field(() => Date, { nullable: false })
  updatedAt: Date;

  @Field(() => Date, { nullable: true })
  deletedAt?: Date;
}

@InputType()
export class CopyGetInputGql {
  @Field({ nullable: true })
  _id?: string;

  @Field({ nullable: true })
  key?: string;

  @Field({ nullable: true })
  lang?: string;
}

@InputType()
export class CopyListInputGql {
  @Field()
  lang: string;
}

@InputType()
export class CopyUpdateInputGql {

  @Field({ nullable: true })
  title?: string;

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true })
  value?: string;

  @Field({ nullable: true })
  lang?: string;

  @Field({ nullable: true })
  active?: boolean;

  @Field({ nullable: true })
  deletedAt?: Date;
}

@InputType()
export class CopyCreateInputGql {
  @Field({ nullable: true })
  title?: string;

  @Field({ nullable: true })
  description?: string;

  @Field()
  key: string;

  @Field()
  value: string;

  @Field()
  lang: string;

  @Field({ nullable: true })
  active?: boolean;
}

