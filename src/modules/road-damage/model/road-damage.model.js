import { Schema, model, Types } from "mongoose";

const roadDamageSchema = new Schema(
  {
    road_id: {
      type: Types.ObjectId,
      ref: "Road",
      required: [true, "Road ID is required"],
    },

    report_id: {
      type: Types.ObjectId,
      ref: "ComplaintReport",
      required: [true, "Report ID is required"],
    },

    damage_type: {
      type: String,
      enum: ["pothole", "crack", "rutting", "other"],
      required: [true, "Damage type is required"],
    },

    image_path: {
      type: String,
      trim: true,
    },

    video_path: {
      type: String,
      trim: true,
    },

    severity: {
      type: String,
      enum: ["low", "medium", "high", "critical"],
      required: [true, "Severity is required"],
    },

    confidence: {
      type: Number,
      min: [0, "Confidence cannot be less than zero"],
      max: [1, "Confidence cannot exceed one"],
      default: null,
    },

    status: {
      type: String,
      enum: ["pending", "verified", "resolved", "rejected"],
      default: "pending",
    },

    detected_at: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

roadDamageSchema.index({ road_id: 1 });
roadDamageSchema.index({ report_id: 1 });
roadDamageSchema.index({ status: 1 });

const RoadDamage = model("RoadDamage", roadDamageSchema);

export default RoadDamage;
