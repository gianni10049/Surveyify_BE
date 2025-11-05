import { Args, ID, Mutation, Query, Resolver } from "@nestjs/graphql";
import { PermissionsService } from "./Permissions/permissions.service";
import { Types } from "mongoose";
import { Connected, User } from "../../Helpers/Auth/roles.decorator";
import { Permissions } from "./permissions.decorator";

@Resolver()
export class PermissionsResolvers {
  constructor(
    private permissionsService: PermissionsService,
  ) {
  }

  // Resolver methods here
  @Query(() => Boolean)
  @Connected(true)
  async havePermission(
    @Args("key") key: string,
    @User() account: any
  ): Promise<boolean> {
    return await this.permissionsService.havePermission({
      key,
      account
    });
  }

  @Mutation(() => Boolean)
  @Connected(true)
  @Permissions(["ASSIGN_PERMISSIONS"])
  async assignPermissions(
    @User() account: any,
    @Args("account_uuid", { type: () => ID }) account_uuid: Types.ObjectId,
    @Args("keys", { type: () => [String] }) keys: string[]
  ): Promise<boolean> {
    return await this.permissionsService.assignPermissions({
      account_uuid,
      keys
    });
  }


}
