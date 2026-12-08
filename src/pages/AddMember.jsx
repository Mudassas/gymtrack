import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import MembersContext from "../context/MembersContext";
import { today } from "../utils/dates";

const AddMember = () => {
  const { addMember } = useContext(MembersContext);
  const navigate = useNavigate();

  // One state object holds all form fields
  const [form, setForm] = useState({
    name: "",
    phone: "",
    plan: "1",
    startDate: today(),
    amount: "",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false); // true while waiting for the backend

  // Updates whichever field was typed in (uses the input's "name")
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    if (!form.name.trim() || !form.amount) {
      setError("Please fill in name and amount paid.");
      return;
    }

    setSaving(true);
    setError("");
    try {
      await addMember(form); // POST /api/members -> saved in MongoDB
      navigate("/members");
    } catch (err) {
      setError(err.message); // e.g. backend not running
      setSaving(false);
    }
  }

  return (
    <div>
      <h1>Add Member</h1>
      <form className="card" onSubmit={handleSubmit} style={{ maxWidth: 480 }}>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} />

        <label>Phone</label>
        <input name="phone" value={form.phone} onChange={handleChange} />

        <label>Plan</label>
        <select name="plan" value={form.plan} onChange={handleChange}>
          <option value="1">1 month</option>
          <option value="3">3 months</option>
          <option value="12">12 months</option>
        </select>

        <label>Start date</label>
        <input type="date" name="startDate" value={form.startDate} onChange={handleChange} />

        <label>Amount paid (€)</label>
        <input type="number" name="amount" min="0" value={form.amount} onChange={handleChange} />

        {/* Conditional rendering: only shown when there is an error */}
        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save member"}
        </button>
      </form>
    </div>
  );
};

export default AddMember;
