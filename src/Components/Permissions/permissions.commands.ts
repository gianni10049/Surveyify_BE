import { Command, Option } from "nestjs-command";
import { Injectable } from "@nestjs/common";
import { PermissionsService } from "./Permissions/permissions.service";
import { PermissionsGroupsService } from "./PermissionsGroups/permissions_groups.service";


@Injectable()
export class PermissionsCommands {
  constructor(
    private readonly permissionsService: PermissionsService,
    private readonly permissionsGroupsService: PermissionsGroupsService
  ) {
  }

  /**
   * @fn create
   * @description Seed permissions
   * @note This method is used to seed permissions
   * @param reset
   */
  @Command({ command: "seed:permissions", describe: "Seed permissions" })
  async create(
    @Option({
      name: "reset",
      describe: "Reset the accounts collection before seeding",
      type: "boolean",
      alias: "r",
      default: false
    }) reset: boolean
  ) {

    if (reset) {
      await this.permissionsService.reset();
      await this.permissionsGroupsService.reset();
    }

    let permissions_rows = {};
    let permissions_groups = {};
    try {
      permissions_rows = await import(`./files/permissions.json`);
      permissions_groups = await import(`./files/permissions_groups.json`);
    } catch (e) {
      console.log(`Error reading file permissions.json`);
    }

    for (const section in permissions_rows) {
      if (section === "default") continue;
      await this.permissionsService.create({
        key: section,
        description: permissions_rows[section].description
      });
    }


    for (const group in permissions_groups) {
      if (group === "default") continue;

      const permissions = [];
      for (const permission_index in permissions_groups[group].permissions) {
        const permission_row = await this.permissionsService.get({
          key: permissions_groups[group].permissions[permission_index]
        });
        permissions.push(permission_row._id);
      }

      await this.permissionsGroupsService.create({
        key: group,
        description: permissions_groups[group].description,
        permissions: permissions,
        superuser: permissions_groups[group].superuser ?? false
      });
    }


  }
}
