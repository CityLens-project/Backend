import { S3CloudProvider } from "../../pkg/cloud/s3.cloud.js";
import { env } from "../config/env.js";

export const s3CloudProvider = new S3CloudProvider({
  region: env.s3.region,
  bucketName: env.s3.bucketName,
  accessKey: env.s3.accessKey,
  secretKey: env.s3.secretKey,
});
