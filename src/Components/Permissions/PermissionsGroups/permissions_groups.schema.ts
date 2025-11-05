import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Schema as MongooseSchema, Types } from "mongoose";

export type PermissionsGroupsDocument = HydratedDocument<PermissionsGroups>;

@Schema({ collection: "permissions_groups" })
export class PermissionsGroups {

  @Prop({ type: MongooseSchema.Types.ObjectId, auto: true})
  _id: Types.ObjectId;

  @Prop({ required: true })
  key: string;

  @Prop({ required: false })
  description: string;

  @Prop({ type: [MongooseSchema.Types.ObjectId], required: false, ref: "Permissions", autopopulate: true, maxDepth: 1 })
  permissions: [PermissionsGroups];

  @Prop({ default: false })
  superuser: boolean;

  @Prop({ default: true })
  active: boolean;

  @Prop({ required: true, default: Date.now })
  createdAt: Date;

  @Prop({ required: true, default: Date.now })
  updatedAt: Date;

  @Prop({ required: false, default: null })
  deletedAt: Date;
}

export const PermissionsGroupsSchema = SchemaFactory.createForClass(PermissionsGroups);
