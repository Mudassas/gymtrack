// Adds 3 sample members (Active, Expiring soon, Expired) if the database is empty.
// Run with: npm run seed
import "dotenv/config";
import mongoose from "mongoose";
import Member from "./models/Member.js";
import { addMonths, today } from "./utils/dates.js";

function sample(name, phone, plan, startDate, amount) {
  return {
    name,
    phone,
    plan,
    startDate,
    expiryDate: addMonths(startDate, plan),
    payments: [{ date: startDate, amount }],
  };
}

await mongoose.connect(process.env.MONGODB_URI, { dbName: "gymtrack" });

const count = await Member.countDocuments();
if (count > 0) {
  console.log(`Database already has ${count} members. Nothing added.`);
} else {
  await Member.insertMany([
    sample("Ali Khan", "0401234567", 3, today(), 120),
    sample("Sara Virtanen", "0407654321", 1, addMonths(today(), -1), 40),
    sample("John Smith", "0409998887", 1, addMonths(today(), -2), 40),
  ]);
  console.log("Added 3 sample members.");
}

await mongoose.disconnect();
