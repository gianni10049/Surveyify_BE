import { Field, InputType, ObjectType } from "@nestjs/graphql";
import { Types } from "mongoose";

@ObjectType()
export class AccountsModel {
  @Field(() => String)
  _id?: Types.ObjectId;


  @Field(() => String, { nullable: true })
  email?: string;

  @Field(() => String, { nullable: true })
  name?: string;

  @Field(() => String, { nullable: true })
  surname?: string;

  @Field(() => String, { nullable: true })
  sex?: string;

  @Field(() => Date, { nullable: true })
  birthday_date?: Date;

  @Field(() => String, { nullable: true, defaultValue: null })
  profile_pic?: string;


  @Field(() => String, { nullable: true })
  temporary_code_recovery?: string;

  @Field(() => Number, { nullable: true, defaultValue: 0 })
  code_recovery_try?: number;

  @Field({ nullable: true })
  new_account?: boolean;

  @Field(() => Boolean, { nullable: true, defaultValue: true })
  active?: boolean;
}

@InputType()
export class LoginGql {
  @Field()
  email: string;

  @Field()
  password: string;
}

@InputType()
export class RegistrationGql {
  @Field()
  email: string;

  @Field()
  password: string;

  @Field({ nullable: true })
  device_id?: string;

  @Field()
  acceptance: boolean;

  @Field()
  name: string;

  @Field({ nullable: true })
  social_login?: boolean;
}

@InputType()
export class PasswordRecoverySendCodeGql{
  @Field()
  email: string;
}

@InputType()
export class PasswordRecoverySendCodeConfirmGql{
  @Field()
  email: string;

  @Field()
  temporary_code: string;
}

@InputType()
export class PasswordRecoveryConfirmGql{
  @Field()
  email: string;

  @Field()
  temporary_code: string;

  @Field()
  password: string;
}
