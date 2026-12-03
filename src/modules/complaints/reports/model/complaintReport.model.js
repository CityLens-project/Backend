import { model, Schema } from "mongoose";

const complaintReportSchema = new Schema(
  {
    user: {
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
      type: string,
      required: true,
      minLength: 10,
      maxLength: 500,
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
  },
  { timestamps: true },
);

export const ComplaintReport = model("ComplaintReport", complaintReportSchema);
