import { useState, useEffect } from "react";
import MembersContext from "./MembersContext";
import {
  fetchMembers,
  createMember,
  renewMemberApi,
  deleteMemberApi,
} from "../services/memberService";

const MembersProvider = ({ children }) => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true); // true until the first load finishes
  const [error, setError] = useState("");

  // Load all members from the backend once, when the app starts
  useEffect(() => {
    fetchMembers()
      .then((data) => setMembers(data))
      .catch((err) =>
        setError(`Could not load members. Is the backend running? (${err.message})`)
      )
      .finally(() => setLoading(false));
  }, []);

  // Each function asks the backend first, then updates the list on screen.
  // If the backend refuses, the error is thrown so the page can show it.

  async function addMember(form) {
    const created = await createMember(form);
    setMembers((prev) => [...prev, created]);
    return created;
  }

  async function renewMember(id, plan, amount) {
    const updated = await renewMemberApi(id, plan, amount);
    setMembers((prev) => prev.map((m) => (m.id === id ? updated : m)));
  }

  async function deleteMember(id) {
    await deleteMemberApi(id);
    setMembers((prev) => prev.filter((m) => m.id !== id));
  }

  return (
    <MembersContext.Provider
      value={{ members, loading, error, addMember, renewMember, deleteMember }}
    >
      {children}
    </MembersContext.Provider>
  );
};

export default MembersProvider;
