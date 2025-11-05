import { Injectable } from "@nestjs/common";
import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import Upload from "graphql-upload/Upload";

@Injectable()
export class S3Service {
  constructor() {
  }

  s3Client = new S3Client({
    forcePathStyle: false, // Configures to use subdomain/virtual calling format.
    endpoint: process.env.S3_DIGITALOCEAN_ENDPOINT,
    region: process.env.S3_DIGITALOCEAN_REGION,
    credentials: {
      accessKeyId: process.env.S3_DIGITALOCEAN_KEY,
      secretAccessKey: process.env.S3_DIGITALOCEAN_SECRET
    }
  });

  async upload(file_key: any, file_content: any) {
    const bucketParams = {
      Bucket: process.env.S3_DIGITALOCEAN_BUCKET,
      Key: file_key,
      Body: file_content,
      ACL: "public-read"
    };
    // @ts-ignore
    return await this.s3Client.send(new PutObjectCommand(bucketParams));
  }

  async getLink(file_key: string) {
    return `https://${process.env.S3_DIGITALOCEAN_BUCKET}.${process.env.S3_DIGITALOCEAN_REGION}.digitaloceanspaces.com/` + file_key;
  }

  async getFile(file_key: string, content_type: any = undefined) {
    return await this.s3Client.send(new GetObjectCommand({
      Bucket: process.env.S3_DIGITALOCEAN_BUCKET,
      Key: file_key,
      ResponseContentType: content_type
    }));
  }

  async getFilesAndUpload(files: Upload[]) {

    const s3_links = [];

    for (const file of files) {
      const { createReadStream, filename } = await file;

      const stream = createReadStream();
      const chunks: any[] = [];
      for await (const chunk of stream) {
        chunks.push(chunk);
      }
      const buffer = Buffer.concat(chunks);


      const correct_filename = filename.replace(/ /g, "_");
      await this.upload(`upload_test/${correct_filename}`, buffer);
      s3_links.push(await this.getLink(`upload_test/${correct_filename}`));
    }

    return s3_links;
  }
}
