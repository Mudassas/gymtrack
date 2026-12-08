import { useState, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import MembersContext from "../context/MembersContext";
import StatusBadge from "../components/StatusBadge";
import { daysLeft } from "../utils/dates";

const MemberDetails = () => {
  // useParams reads the member id from the URL: /members/:id
  const { id } = useParams();
  const navigate = useNavigate();
  const { members, loading, renewMember, deleteMember } = useContext(MembersContext);

  // Renew form fields
  const [plan, setPlan] = useState("1");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  // Wait for the members to arrive from the backend
  if (loading) return <p className="muted">Loading member...</p>;

  const member = members.find((m) => m.id === id);

  // Conditional rendering: wrong or deleted id
  if (!member) {
    return (
      <div>
        <h1>Member not found</h1>
        <Link to="/members">Back to members</Link>
      </div>
    );
  }

  async function handleRenew(e) {
    e.preventDefault();
    if (!amount) {
      setMessage("Please enter the amount paid.");
      return;
    }
    setSaving(true);
    try {
      await renewMember(member.id, plan, amount); // PUT /api/members/:id/renew
      setAmount("");
      setMessage("Membership renewed.");
    } catch (err) {
      setMessage(err.message);
    }
    setSaving(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Delete ${member.name}?`)) return;
    try {
      await deleteMember(member.id); // DELETE /api/members/:id
      navigate("/members");
    } catch (err) {
      setMessage(err.message);
    }
  }

  const days = daysLeft(member.expiryDate);

  return (
    <div>
      <Link to="/members">← Back to members</Link>
      <h1 style={{ marginTop: 12 }}>{member.name}</h1>

      <div className="card">
        <p>Phone: {member.phone || "—"}</p>
        <p>Plan: {member.plan} month(s)</p>
        <p>Started: {member.startDate}</p>
        <p>
          Expires: {member.expiryDate} (
          {days < 0 ? `expired ${-days} days ago` : `${days} days left`})
        </p>
        <p>Status: <StatusBadge expiryDate={member.expiryDate} /></p>
      </div>

      <h2>Renew membership</h2>
      <form className="card" onSubmit={handleRenew} style={{ maxWidth: 480 }}>
        <label>Plan</label>
        <select value={plan} onChange={(e) => setPlan(e.target.value)}>
          <option value="1">1 month</option>
          <option value="3">3 months</option>
          <option value="12">12 months</option>
        </select>

        <label>Amount paid (€)</label>
        <input
          type="number"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        {message && <p className="muted">{message}</p>}

        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Renew"}
        </button>
      </form>

      <h2>Payment history</h2>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {/* .map() turns each payment into one table row */}
          {member.payments.map((p, index) => (
            <tr key={index}>
              <td>{p.date}</td>
              <td>€{p.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p style={{ marginTop: 28 }}>
        <button className="btn-light" onClick={handleDelete}>Delete member</button>
      </p>
    </div>
  );
};

export default MemberDetails;
