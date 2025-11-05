import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Schema as MongooseSchema, Types } from "mongoose";

export type SettingDocument = HydratedDocument<Setting>;

@Schema({ collection: "settings" })
export class Setting {

  @Prop({ type: MongooseSchema.Types.ObjectId, auto: true })
  _id: Types.ObjectId;

  @Prop({ required: true })
  key: string;

  @Prop({ required: true })
  value: string;

  @Prop()
  label?: string;

  @Prop({ required: true })
  section: string;

  @Prop()
  description?: string;

  @Prop({ required: true })
  type: string;

  @Prop()
  options?: string;

  @Prop({ default: false })
  editable: boolean;

  @Prop({ default: true })
  active: boolean;

  @Prop({ required: true, default: Date.now })
  createdAt: Date;

  @Prop({ required: true, default: Date.now })
  updatedAt: Date;

  @Prop({ required: false, default: null })
  deletedAt: Date;
}

export const SettingsSchema = SchemaFactory.createForClass(Setting);
