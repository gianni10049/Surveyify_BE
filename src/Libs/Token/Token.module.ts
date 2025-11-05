import { forwardRef, Module } from "@nestjs/common";
import { TokenService } from "./Token.service";
import { JwtModule } from "@nestjs/jwt";
import { AccountsModule } from "../../Components/Accounts/accounts.module";
import { TokenResolvers } from "./Token.resolvers";

@Module({
  controllers: [],
  providers: [TokenService, TokenResolvers],
  imports: [
    JwtModule.register({
      global: true,
      secret: process.env.TOKEN_KEY,
      signOptions: { expiresIn: '1d' },
    }),
    forwardRef(() => AccountsModule),
  ],
  exports: [TokenService, TokenResolvers],
})
export class TokenModule {}
