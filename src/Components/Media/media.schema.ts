import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type MediaDocument = HydratedDocument<Media>;

@Schema({ collection: "media" })
export class Media {

  @Prop({ required: false })
  title?: string;

  @Prop({ required: false })
  description?: string;

  @Prop({ required: true })
  key: string;

  @Prop({ required: true })
  value: string;

  @Prop({ required: true, default: true})
  active: boolean;

  @Prop({ required: true, default: Date.now})
  createdAt: Date;

  @Prop({ required: true, default: Date.now})
  updatedAt: Date;

  @Prop({ required: false, default: null })
  deletedAt: Date;
}

export const MediaSchema = SchemaFactory.createForClass(Media);
