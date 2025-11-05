import {  Module } from '@nestjs/common';
import { MediaService } from './media.service';
import {  MediaResolver } from "./media.resolvers";
import { MongooseModule } from '@nestjs/mongoose';
import { Media, MediaSchema } from './media.schema';
import { UtilsModule } from "../../Libs/Utils/Utils.module";
import {  MediaSeeder } from "./media.commands";

@Module({
  controllers: [],
  providers: [MediaService, MediaResolver, MediaSeeder],
  imports: [
    MongooseModule.forFeature([{ name: Media.name, schema: MediaSchema }]),
    UtilsModule,
  ],
  exports: [MediaService, MediaResolver],
})
export class MediaModule {}
