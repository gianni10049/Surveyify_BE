import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { GqlExecutionContext } from "@nestjs/graphql";
import { Reflector } from "@nestjs/core";
import { Permissions } from "./permissions.decorator";
import { PermissionsService } from "./Permissions/permissions.service";
import { checkPermissionsDto } from "./Permissions/permissions.dto";

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private permissionsService: PermissionsService
  ){}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const permissions = this.reflector.get(Permissions, context.getHandler());

    if (!permissions) {
      return true;
    }

    const account_data = GqlExecutionContext.create(context).getContext().req.user;


    // CHECK ROLES
    return await this.checkPermissions({
      account_data,
      permissions
    });
  }

  /**
   * @fn checkRoles
   * @desc Check roles
   * @note This method is used to check the roles
   * @param data
   */
  async checkPermissions(data: checkPermissionsDto): Promise<boolean> {
    const { account_data, permissions } = data;

    if (!account_data) {
      throw new Error("Permesso negato.");
    }

    for (const permission of permissions) {
      const control = await this.permissionsService.havePermission({
        account: account_data,
        key: permission
      });

      if (!control) {
        throw new Error("Permesso negato.");
      }
    }

    return true;
  }

}
