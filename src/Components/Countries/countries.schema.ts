import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type CountriesDocument = HydratedDocument<Countries>;

@Schema({ collection: "countries" })
export class Countries {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  dial_code: string;

  @Prop({ required: true, default: null })
  flag: string;

  @Prop({ required: true, default: true })
  active: boolean;

  @Prop({ required: true, default: Date.now })
  createdAt: Date;

  @Prop({ required: true, default: Date.now })
  updatedAt: Date;

  @Prop({ required: false, default: null })
  deletedAt: Date;
}

export const CountriesSchema = SchemaFactory.createForClass(Countries);
