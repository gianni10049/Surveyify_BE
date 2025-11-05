import { Module } from "@nestjs/common";
import { CountriesService } from "./countries.service";
import { CountriesResolvers } from "./countries.resolvers";
import { MongooseModule } from "@nestjs/mongoose";
import { Countries, CountriesSchema } from "./countries.schema";
import { CountriesSeeder } from "./countries.commands";

@Module({
  controllers: [],
  providers: [CountriesService, CountriesResolvers, CountriesSeeder],
  imports: [
    MongooseModule.forFeature([{ name: Countries.name, schema: CountriesSchema }])
  ],
  exports: [CountriesService]
})

export class CountriesModule {
}
