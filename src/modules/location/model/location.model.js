import mongoose from "mongoose";

const locationSchema = new mongoose.Schema(
  {
    latitude: {
      type: Number,
      required: [true, "Latitude is required"],
      min: -90,
      max: 90,
    },

    longitude: {
      type: Number,
      required: [true, "Longitude is required"],
      min: -180,
      max: 180,
    },

    address: {
      type: String,
      trim: true,
      default: null,
    },

    zone: {
      type: String,
      trim: true,
      default: null,
    },

    geom: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },

      coordinates: {
        type: [Number],
        required: true,
      },
    },
  },
  {
    versionKey: false,
  },
);

// Automatically generate GeoJSON from latitude and longitude
locationSchema.pre("validate", function () {
  if (typeof this.latitude === "number" && typeof this.longitude === "number") {
    this.geom = {
      type: "Point",
      coordinates: [this.longitude, this.latitude],
    };
  }
});

locationSchema.index({ geom: "2dsphere" });

const Location = mongoose.model("Location", locationSchema);

export default Location;
