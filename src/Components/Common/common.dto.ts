import { SortOrder } from "mongoose";
import { Account } from "../Accounts/Accounts/accounts.schema";

export class QueryOptionsDto {
  readonly limit?: number;
  readonly page?: number;
  readonly sort?: string | {   [key: string]: SortOrder | {     $meta: any;   }; } | [string, SortOrder][]
  readonly filter?: string;
}

export class CommonResponseDto {
  response: string;
  responseStatus: boolean;
  token?: string;
  refreshToken?: string;
  new_uuid?: string;
  account?: Account;
}
