export async function uploadFiles(files, path, id) {
  return ([imageKey, videoKey] = await Promise.all([
    files?.image
      ? s3CloudProvider.uploadFile(files.image[0], `${path}/${id}`)
      : null,

    files?.video
      ? s3CloudProvider.uploadFile(files.video[0], `${path}/${id}`)
      : null,
  ]));
}
