import { Types } from "mongoose";

export class SettingDto {
  readonly _id: Types.ObjectId;
  key: string;
  value: string;
  label?: string;
  section: string;
  description?: string;
  type: string;
  options?: string;
  editable: boolean;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export class SettingGetInputDto {
  key: string;
}

export class SettingListInputDto {
  keys?: any;
  editable?: boolean;
  type?: string;
  section?: string;
}

export class SettingUpdateInputDto {
  value?: string;
  label?: string;
  description?: string;
  active?: boolean;
  updatedAt?: Date;
}

export class SettingCreateInputDto {
  key: string;
  value: string;
  label?: string;
  section: string;
  description?: string;
  type: string;
  options?: string;
  editable?: boolean;
  active?: boolean;
}

export class SettingDeleteDto {
  _id: Types.ObjectId;
}

export class SettingDestroyDto {
}
