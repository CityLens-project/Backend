import RoadDamage from "../model/road-damage.model.js";

export async function create(data) {
  return RoadDamage.create(data);
}

export async function findAll() {
  return RoadDamage.find()
    .populate("road_id")
    .populate("report_id")
    .sort({ detected_at: -1 });
}

export async function findById(id) {
  return RoadDamage.findById(id).populate("road_id").populate("report_id");
}

export async function updateById(id, data) {
  return RoadDamage.findByIdAndUpdate(id, data, {
    returnDocument: "after",
    runValidators: true,
  });
}

export async function deleteById(id) {
  return RoadDamage.findByIdAndDelete(id);
}
