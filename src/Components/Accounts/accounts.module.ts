import { forwardRef, Module } from "@nestjs/common";
import { AccountsService } from "./Accounts/accounts.service";
import { AccountsResolvers } from "./Accounts/accounts.resolvers";
import { MongooseModule } from "@nestjs/mongoose";
import { Account, AccountsSchema } from "./Accounts/accounts.schema";
import { TokenModule } from "../../Libs/Token/Token.module";
import { UtilsModule } from "../../Libs/Utils/Utils.module";
import { EmailsModule } from "@dopaminers/emails";
import { AccountsCommands } from "./accounts.commands";
import { CountriesModule } from "../Countries/countries.module";
import { PermissionsModule } from "../Permissions/permissions.module";

@Module({
  controllers: [],
  providers: [

    //-- Accounts
    AccountsService,
    AccountsResolvers,

    //-- General
    AccountsCommands
  ],
  imports: [
    MongooseModule.forFeature([{ name: Account.name, schema: AccountsSchema }]),
    forwardRef(() => TokenModule),
    UtilsModule,
    EmailsModule.forRoot({
      SMTP_SENDER: process.env.SMTP_SENDER,
      SMTP_HOST: process.env.SMTP_HOST,
      SMTP_PORT: parseInt(process.env.SMTP_PORT),
      SMTP_USER: process.env.SMTP_USER,
      SMTP_PASS: process.env.SMTP_PASSWORD,
    }),
    CountriesModule,
    forwardRef(() => PermissionsModule),
  ],
  exports: [AccountsService]
})
export class AccountsModule {
}
