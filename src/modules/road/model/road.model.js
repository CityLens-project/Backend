import { model, Schema, Types } from "mongoose";
import { calculateLineStringLength } from "../utils/geo.utils.js";

const roadSchema = new Schema(
  {
    road_name: {
      type: String,
      required: [true, "Road name is required"],
      trim: true,
    },

    length: {
      type: Number,
      required: true,
      min: 0,
    },

    speed_limit: {
      type: Number,
      required: [true, "Speed limit is required"],
      min: [1, "Speed limit must be greater than zero"],
    },

    status: {
      type: String,
      enum: ["open", "closed", "under_maintenance"],
      default: "open",
    },

    start_location_id: {
      type: Types.ObjectId,
      ref: "Location",
      required: true,
    },

    end_location_id: {
      type: Types.ObjectId,
      ref: "Location",
      required: true,
    },

    geom: {
      type: {
        type: String,
        enum: ["LineString"],
        required: true,
        default: "LineString",
      },

      coordinates: {
        type: [[Number]],
        required: true,
        validate: {
          validator: function (coordinates) {
            return (
              Array.isArray(coordinates) &&
              coordinates.length >= 2 &&
              coordinates.every(
                (point) =>
                  Array.isArray(point) &&
                  point.length === 2 &&
                  point.every(Number.isFinite) &&
                  point[0] >= -180 &&
                  point[0] <= 180 &&
                  point[1] >= -90 &&
                  point[1] <= 90,
              )
            );
          },
          message: "LineString must contain at least two valid coordinates",
        },
      },
    },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
);

// Calculate road length automatically before validation
roadSchema.pre("validate", function () {
  if (this.geom?.coordinates?.length >= 2) {
    this.length = calculateLineStringLength(this.geom.coordinates);
  }
});

// Geospatial index
roadSchema.index({ geom: "2dsphere" });

const Road = model("Road", roadSchema);

export default Road;
