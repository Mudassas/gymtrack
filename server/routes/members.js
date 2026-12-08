// REST API for members:
//   GET    /api/members            -> list all members
//   POST   /api/members            -> add a member
//   PUT    /api/members/:id/renew  -> renew a membership
//   DELETE /api/members/:id        -> delete a member
import { Router } from "express";
import mongoose from "mongoose";
import Member from "../models/Member.js";
import { addMonths, today } from "../utils/dates.js";

const router = Router();
const PLANS = [1, 3, 12];

router.get("/", async (req, res) => {
  const members = await Member.find().sort({ createdAt: 1 });
  res.json(members);
});

router.post("/", async (req, res) => {
  const { name, phone, plan, startDate, amount } = req.body;
  const planMonths = Number(plan);

  if (!name || !name.trim()) {
    return res.status(400).json({ error: "Name is required." });
  }
  if (!PLANS.includes(planMonths)) {
    return res.status(400).json({ error: "Plan must be 1, 3 or 12 months." });
  }
  if (amount === undefined || amount === "" || Number(amount) < 0) {
    return res.status(400).json({ error: "Amount paid is required." });
  }

  const start = startDate || today();
  const member = await Member.create({
    name: name.trim(),
    phone: phone || "",
    plan: planMonths,
    startDate: start,
    expiryDate: addMonths(start, planMonths),
    payments: [{ date: start, amount: Number(amount) }],
  });

  res.status(201).json(member); // 201 = Created
});

router.put("/:id/renew", async (req, res) => {
  const { id } = req.params;
  const planMonths = Number(req.body.plan);
  const amount = req.body.amount;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({ error: "Member not found." });
  }
  if (!PLANS.includes(planMonths)) {
    return res.status(400).json({ error: "Plan must be 1, 3 or 12 months." });
  }
  if (amount === undefined || amount === "" || Number(amount) < 0) {
    return res.status(400).json({ error: "Amount paid is required." });
  }

  const member = await Member.findById(id);
  if (!member) {
    return res.status(404).json({ error: "Member not found." });
  }

  // Expired? New period starts today. Still active? Extend from the expiry date.
  const base = member.expiryDate < today() ? today() : member.expiryDate;
  member.plan = planMonths;
  member.expiryDate = addMonths(base, planMonths);
  member.payments.push({ date: today(), amount: Number(amount) });
  await member.save();

  res.json(member);
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({ error: "Member not found." });
  }
  const deleted = await Member.findByIdAndDelete(id);
  if (!deleted) {
    return res.status(404).json({ error: "Member not found." });
  }
  res.status(204).end(); // 204 = deleted, nothing to send back
});

export default router;
