// GymTrack backend: starts the Express server and connects to MongoDB.
import "dotenv/config"; // reads MONGODB_URI and PORT from the .env file
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import memberRoutes from "./routes/members.js";

const app = express();

app.use(cors()); // allow the React website (localhost:5173) to call this API
app.use(express.json()); // read JSON sent in request bodies

app.get("/", (req, res) => {
  res.send("GymTrack API is running");
});

// All member requests start with /api/members
app.use("/api/members", memberRoutes);

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGODB_URI, { dbName: "gymtrack" })
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Could not connect to MongoDB:", err.message);
    process.exit(1);
  });
