import { MiddlewareConsumer, Module } from "@nestjs/common";
import { GraphQLModule } from "@nestjs/graphql";
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";
import { join } from "path";
import { ApolloServerPluginLandingPageLocalDefault } from "@apollo/server/plugin/landingPage/default";
import { AccountsModule } from "./Components/Accounts/accounts.module";
import { MongooseModule } from "@nestjs/mongoose";
import { ConfigModule } from "@nestjs/config";
import { APP_GUARD, APP_INTERCEPTOR } from "@nestjs/core";
import { PermissionsGuard } from "./Components/Permissions/permissions.guard";
import { TokenModule } from "./Libs/Token/Token.module";
import { GraphqlInterceptor } from "./Libs/Logs/logs.interceptor";
import { LogsModule } from "./Libs/Logs/logs.module";
import { UtilsModule } from "./Libs/Utils/Utils.module";
import { EmailsModule } from "@dopaminers/emails";
import { CopyModule } from "./Components/Copy/copy.module";
import { CommandModule } from "nestjs-command";
import { MediaModule } from "./Components/Media/media.module";
import { CountriesModule } from "./Components/Countries/countries.module";
import { CommonModule } from "./Components/Common/common.module";
import graphqlUploadExpress from "graphql-upload/graphqlUploadExpress.js";
import { PermissionsModule } from "./Components/Permissions/permissions.module";
import { ConnectedGuard } from "./Helpers/Auth/connected.guard";
import { SettingsModule } from "./Components/Settings/settings.module";

@Module({
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ConnectedGuard,
    },
    {
      provide: APP_GUARD,
      useClass: PermissionsGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: GraphqlInterceptor,
    },
  ],
  imports: [

    //! CONFIG
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    //! COMPONENTS
    AccountsModule,
    CommonModule,
    CopyModule,
    CountriesModule,
    MediaModule,
    PermissionsModule,
    SettingsModule,

    //! LIBS
    TokenModule,
    LogsModule,
    UtilsModule,
    EmailsModule,
    CommandModule,

    //! GENERAL
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/GQL/schema.gql'),
      sortSchema: true,
      plugins: [ApolloServerPluginLandingPageLocalDefault()],
      playground: false,
    }),
    MongooseModule.forRoot(
      process.env.DB_MONGO_URI || 'mongodb://localhost:27017/apollo',
      {
        dbName: process.env.DB_MONGO_DBNAME || 'test_db',
        connectionFactory: (connection) => {
          // eslint-disable-next-line @typescript-eslint/no-var-requires
          connection.plugin(require('mongoose-autopopulate'));
          return connection;
        }
      }
    ),
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(graphqlUploadExpress()) // Configura il middleware per gli upload
      .forRoutes('graphql');
  }
}
