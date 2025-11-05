import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Schema as MongooseSchema, Types } from "mongoose";
import { Permissions } from "../../Permissions/Permissions/permissions.schema";
import { PermissionsGroups } from "../../Permissions/PermissionsGroups/permissions_groups.schema";

export type AccountDocument = HydratedDocument<Account>;

@Schema({ collection: "accounts" })
export class Account {

  @Prop({ type: MongooseSchema.Types.ObjectId, auto: true })
  _id: Types.ObjectId;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop()
  name: string;

  @Prop()
  surname?: string;

  @Prop()
  sex?: string;

  @Prop()
  birthday_date?: Date;

  @Prop()
  profile_pic?: string;

  @Prop({ default: null })
  temporary_code_recovery: string;

  @Prop({ default: 0 })
  code_recovery_try: number;

  @Prop({ default: false })
  new_account?: boolean;

  @Prop()
  device_id?: string;

  @Prop({ default: false })
  social_login: boolean;


  @Prop({
    ref: "Permissions",
    autopopulate: true,
    maxDepth: 1,
    type: [MongooseSchema.Types.ObjectId]
  })
  permissions?: [Permissions];

  @Prop({
    ref: "PermissionsGroups",
    autopopulate: true,
    maxDepth: 1,
    type: [MongooseSchema.Types.ObjectId]
  })
  groups_permissions?: [PermissionsGroups];


  @Prop({ default: true })
  active: boolean;

  @Prop({ required: true, default: Date.now })
  createdAt: Date;

  @Prop({ required: true, default: Date.now })
  updatedAt: Date;

  @Prop({ required: false, default: null })
  deletedAt: Date;
}

export const AccountsSchema = SchemaFactory.createForClass(Account);
