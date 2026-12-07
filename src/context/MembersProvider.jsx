import { useState, useEffect } from "react";
import MembersContext from "./MembersContext";
import { loadMembers, saveMembers } from "../services/memberService";
import { addMonths, today } from "../utils/dates";

const MembersProvider = ({ children }) => {
  // Load saved members once, when the app starts
  const [members, setMembers] = useState(loadMembers);

  // Every time members change, save them to localStorage
  useEffect(() => {
    saveMembers(members);
  }, [members]);

  // form = { name, phone, plan, startDate, amount }
  function addMember(form) {
    const plan = Number(form.plan);
    const newMember = {
      id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
      name: form.name,
      phone: form.phone,
      plan: plan,
      startDate: form.startDate,
      expiryDate: addMonths(form.startDate, plan),
      payments: [{ date: form.startDate, amount: Number(form.amount) }],
    };
    setMembers((prev) => [...prev, newMember]);
  }

  function renewMember(id, plan, amount) {
    setMembers((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        // Expired? New period starts today. Still active? Extend from expiry date.
        const base = m.expiryDate < today() ? today() : m.expiryDate;
        return {
          ...m,
          plan: Number(plan),
          expiryDate: addMonths(base, Number(plan)),
          payments: [...m.payments, { date: today(), amount: Number(amount) }],
        };
      })
    );
  }

  function deleteMember(id) {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  }

  return (
    <MembersContext.Provider value={{ members, addMember, renewMember, deleteMember }}>
      {children}
    </MembersContext.Provider>
  );
};

export default MembersProvider;
