// The shape of one member document in the MongoDB "members" collection.
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    date: { type: String, required: true }, // "YYYY-MM-DD"
    amount: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const memberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, default: "" },
    plan: { type: Number, required: true, enum: [1, 3, 12] }, // months
    startDate: { type: String, required: true },
    expiryDate: { type: String, required: true },
    payments: { type: [paymentSchema], default: [] },
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

// Send "id" instead of MongoDB's "_id" so the React code stays the same
memberSchema.set("toJSON", {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

export default mongoose.model("Member", memberSchema);
