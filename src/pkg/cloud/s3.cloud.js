import {
  DeleteObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";

export class S3CloudProvider {
  client;
  bucketName;

  constructor(config) {
    this.client = new S3Client({
      region: config.region,
      credentials: {
        accessKeyId: config.accessKey,
        secretAccessKey: config.secretKey,
      },
    });
    this.bucketName = config.bucketName;
  }

  async uploadFile(file, path) {
    const command = new PutObjectCommand({
      Bucket: this.bucketName,
      Body: file.buffer,
      ContentType: file.mimeType,
      Key: `${path}/${new Date().toISOString()}-${file.originalname}`,
    });
    await this.client.send(command);
    return command.input.Key;
  }

  async deleteFile(key) {
    const command = new DeleteObjectCommand({
      Bucket: this.bucketName,
      Key: key,
    });
    return await this.client.send(command);
  }
}
