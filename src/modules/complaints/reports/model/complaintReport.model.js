import { model, Schema } from "mongoose";

const complaintReportSchema = new Schema(
  {
    citizenId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    description: {
      type: string,
      required: true,
      minLength: 3,
      maxLength: 500,
      trim: true,
    },
    location: {
      type: {
        type: String,
        enum: ["Point"],
        required: true,
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },

    attachments: [
      {
        type: String,
      },
    ],

    status: {
      type: String,
      enum: ["submitted", "under_review", "assigned", "resolved", "rejected"],
      default: "submitted",
    },
  },
  { timestamps: true },
);

complaintReportSchema.index({
  location: "2dsphere",
});

export const ComplaintReport = model("Complaint Report", complaintReportSchema);
