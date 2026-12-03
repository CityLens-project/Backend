import { User } from "../model/user.model.js";

export async function updateUserByEmail(email, updatedData) {
  return await User.findOneAndUpdate({ email }, updatedData, {
    returnDocument: "after",
  });
}

export async function findUserById(id) {
  return User.findOne({ _id: id, isDeleted: false }).select("-password -__v");
}

export async function findAllUsers() {
  return User.find({ isDeleted: false }).select("-password -__v");
}

export async function updateUserById(id, updatedData) {
  return User.findOneAndUpdate(
    { _id: id, isDeleted: false },
    updatedData,
    { new: true, runValidators: true, projection: { password: 0, __v: 0 } },
  );
}

export async function softDeleteUserById(id) {
  return User.findOneAndUpdate(
    { _id: id, isDeleted: false },
    { isDeleted: true },
    { new: true, projection: { password: 0, __v: 0 } },
  );
}
