import { forwardRef, Module } from "@nestjs/common";
import { PermissionsService } from "./Permissions/permissions.service";
import { MongooseModule } from "@nestjs/mongoose";
import { Permissions, PermissionsSchema } from "./Permissions/permissions.schema";
import { UtilsModule } from "../../Libs/Utils/Utils.module";
import { PermissionsCommands } from "./permissions.commands";
import { PermissionsGroups, PermissionsGroupsSchema } from "./PermissionsGroups/permissions_groups.schema";
import { PermissionsGroupsService } from "./PermissionsGroups/permissions_groups.service";
import { PermissionsResolvers } from "./permissions.resolvers";
import { AccountsModule } from "../Accounts/accounts.module";

@Module({
  controllers: [],
  providers: [
    PermissionsService,
    PermissionsGroupsService,
    PermissionsResolvers,
    PermissionsCommands
  ],
  imports: [
    MongooseModule.forFeature([{ name: Permissions.name, schema: PermissionsSchema }]),
    MongooseModule.forFeature([{ name: PermissionsGroups.name, schema: PermissionsGroupsSchema }]),
    UtilsModule,
    forwardRef(() => AccountsModule),
  ],
  exports: [PermissionsService, PermissionsGroupsService]
})
export class PermissionsModule {
}
