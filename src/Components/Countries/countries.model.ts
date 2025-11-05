import { Field, InputType, ObjectType } from "@nestjs/graphql";
import { Types } from "mongoose";

@ObjectType()
export class CountriesModel {
  @Field(() => String)
  _id?: Types.ObjectId;

  @Field(() => String)
  name: string;

  @Field(() => String)
  dial_code: string;

  @Field(() => String, { nullable: true })
  flag?: string;

  @Field(() => Boolean, { nullable: true })
  active?: boolean;
}


@InputType()
export class CountryGetInputGql {
  @Field({ nullable: true })
  id?: string;

  @Field({ nullable: true })
  dial_code?: string;

  @Field({ nullable: true })
  name?: string;
}

@InputType()
export class CountriesListInputGql {
  @Field()
  active: boolean;
}

@InputType()
export class CountryUpdateInputGql {

  @Field({ nullable: true })
  name?: string;

  @Field({ nullable: true })
  dial_code?: string;

  @Field({ nullable: true })
  flag?: string;

  @Field({ nullable: true })
  active?: boolean;
}

@InputType()
export class CountryCreateInputGql {
  @Field()
  name: string;

  @Field()
  dial_code: string;

  @Field({ nullable: true })
  flag?: string;

  @Field({ nullable: true })
  active?: boolean;
}
