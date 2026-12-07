import { model, Schema } from "mongoose";

const complaintReportSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    locationId: {
      type: Schema.Types.ObjectId,
      ref: "Location",
      required: true,
    },

    description: {
      type: String,
      required: true,
      minLength: 10,
      maxLength: 1000,
      trim: true,
    },

    imagePath: {
      type: String,
      default: null,
    },

    videoPath: {
      type: String,
      default: null,
    },

    status: {
      type: String,
      enum: ["submitted", "under_review", "assigned", "resolved", "rejected"],
      default: "submitted",
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

export const ComplaintReport = model("ComplaintReport", complaintReportSchema);
