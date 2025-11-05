import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Schema as MongooseSchema, Types } from "mongoose";

export type PermissionsDocument = HydratedDocument<Permissions>;

@Schema({ collection: "permissions" })
export class Permissions {

  @Prop({ type: MongooseSchema.Types.ObjectId, auto: true})
  _id: Types.ObjectId;

  @Prop()
  key: string;

  @Prop()
  description: string;

  @Prop({ default: true })
  active: boolean;

  @Prop({ required: true, default: Date.now })
  createdAt: Date;

  @Prop({ required: true, default: Date.now })
  updatedAt: Date;

  @Prop({ required: false, default: null })
  deletedAt: Date;
}

export const PermissionsSchema = SchemaFactory.createForClass(Permissions);
