import multer, { diskStorage } from "multer";

export function multerUpload() {
  return multer({ storage: diskStorage({}) });
}

export function multerUploadSingle(fieldName) {
  return multerUpload().single(fieldName);
}

export function multerUploadArray(fieldName, maxCount) {
  return multerUpload().array(fieldName, maxCount);
}

export function multerUploadFields(fields) {
  return multerUpload().fields(fields);
}
