import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Schema as MongooseSchema, Types } from "mongoose";

export type CopyDocument = HydratedDocument<Copy>;

@Schema({ collection: "copy" })
export class Copy {

  @Prop({ type: MongooseSchema.Types.ObjectId,  auto: true})
  _id: Types.ObjectId;

  @Prop({ required: false })
  title?: string;

  @Prop({ required: false })
  description?: string;

  @Prop({ required: true })
  key: string;

  @Prop({ required: true })
  value: string;

  @Prop({ required: true })
  lang: string;

  @Prop({ required: true, default: true})
  active: boolean;

  @Prop({ required: true, default: Date.now})
  createdAt: Date;

  @Prop({ required: true, default: Date.now})
  updatedAt: Date;

  @Prop({ required: false, default: null })
  deletedAt: Date;
}

export const CopySchema = SchemaFactory.createForClass(Copy);
