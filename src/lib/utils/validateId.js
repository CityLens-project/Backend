export function validateId(id, error) {
  if (!/^[a-f\d]{24}$/i.test(id)) throw error;
}
