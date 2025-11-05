import { Types } from "mongoose";

export class MediaDto {
   readonly _id: Types.ObjectId;
   title?: string;
   description?: string;
   key: string;
   value: string;
   active: boolean;
   createdAt: Date;
   updatedAt: Date;
   deletedAt?: Date;
}


export class MediaGetInputDto {
   _id?: string;
   key?: string;
}

export class MediaListInputDto {
}

export class MediaCreateInputDto {
   title?: string;
   description?: string;
   key: string;
   value: string;
   active?: boolean;
}

export class MediaUpdateInputDto {
   title?: string;
   description?: string;
   value?: string;
   lang?: string;
   active?: boolean;
}

export class MediaDestroyDto {
}

