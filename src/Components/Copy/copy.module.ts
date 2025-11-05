import {  Module } from '@nestjs/common';
import { CopyService } from './copy.service';
import {  CopyResolver } from "./copy.resolvers";
import { MongooseModule } from '@nestjs/mongoose';
import { Copy, CopySchema } from './copy.schema';
import { UtilsModule } from "../../Libs/Utils/Utils.module";
import {  CopySeeder } from "./copy.commands";

@Module({
  controllers: [],
  providers: [CopyService, CopyResolver, CopySeeder],
  imports: [
    MongooseModule.forFeature([{ name: Copy.name, schema: CopySchema }]),
    UtilsModule,
  ],
  exports: [CopyService, CopyResolver],
})
export class CopyModule {}
