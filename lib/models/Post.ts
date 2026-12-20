import { Schema, model, models } from "mongoose";

const locationSchema = new Schema(
  {
    latitude: {
      type: String,
      default: null,
    },
    longitude: {
      type: String,
      default: null,
    },
  },
  { _id: false }
);

const districtSchema = new Schema(
  {
    code: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
  },
  { _id: false }
);

const postSchema = new Schema(
  {
    location: {
      type: locationSchema,
      required: true,
    },
    district: {
      type: districtSchema,
      required: true,
    },
    postNumber: {
      type: String,
      required: true,
    },
    electricalCells: {
      type: [String],
      default: [],
    },
    protectionCells: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const Post =
  models.Post || model("Post", postSchema);

export default Post;
