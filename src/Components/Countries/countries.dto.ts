import { Types } from "mongoose";

export class CountryDto {
   readonly _id: Types.ObjectId;
   name: string;
   dial_code: string;
   flag: string;
   active: boolean;
   createdAt: Date;
   updatedAt: Date;
   deletedAt: Date;
}

export class CountryGetInputDto {
   _id?: Types.ObjectId;
   dial_code?: string;
   name?: string;
}

export class CountriesListInputDto {
   active: boolean;
}

export class CountryCreateInputDto {
   name: string;
   dial_code: string;
   flag?: string;
   active?: boolean;
}

export class CountryUpdateInputDto {
   name?: string;
   dial_code?: string;
   flag?: string;
   active?: boolean;
}

export class CountryDeleteInputDto {
   active?: boolean;
}

export class CountryDestroyDto {
   active?: boolean;
}
