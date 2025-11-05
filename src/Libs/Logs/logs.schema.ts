import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, now, Schema as SchemaMongoose, Types } from "mongoose";

export type LogDocument = HydratedDocument<Logs>;

@Schema({ collection: "logs_graphql" })
export class Logs {
  @Prop({type: Types.ObjectId, default: null})
  user: Types.ObjectId;

  @Prop({ type: String, required: true})
  module: string;

  @Prop({ type: String, required: true})
  action: string;

  @Prop({type: SchemaMongoose.Types.Mixed, required: true, default: null})
  data: any;

  @Prop({ type: Date, default: now() })
  createdAt: Date;

  @Prop({ type: Date, default: now() })
  updatedAt: Date;

  @Prop({ type: Date })
  deletedAt?: Date;
}

export const LogSchema = SchemaFactory.createForClass(Logs);
