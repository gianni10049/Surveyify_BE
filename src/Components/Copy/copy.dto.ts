import { Types } from "mongoose";

export class CopyDto {
   readonly _id: Types.ObjectId;
  title?: string;
  description?: string;
  key: string;
  value: string;
  lang: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export class FindCopyByIdDto {
   _id: Types.ObjectId;
}

export class CopyGetInputDto {
   _id?: string;
   key?: string;
   lang?: string;
}

export class CopyListInputDto {
   lang: string;
}

export class CopyCreateInputDto {
  title?: string;
  description?: string;
  key: string;
  value: string;
  lang: string;
  active?: boolean;
}

export class CopyUpdateInputDto {
   title?: string;
   description?: string;
   value?: string;
   lang?: string;
   active?: boolean;
}

export class CopyDeleteAllInputDto {
   lang: string;
}

export class CopyDestroyDto {
   lang?: string;
}

export enum CopyLang {
  IT = 'IT',
  EN = 'EN',
}
