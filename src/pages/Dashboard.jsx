import { useContext } from "react";
import { Link } from "react-router-dom";
import MembersContext from "../context/MembersContext";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import { getStatus, daysLeft, today, addMonths } from "../utils/dates";

const Dashboard = () => {
  const { members, addMember } = useContext(MembersContext);

  // Count members by status
  const active = members.filter((m) => getStatus(m.expiryDate) === "Active").length;
  const expiringSoon = members.filter((m) => getStatus(m.expiryDate) === "Expiring soon");
  const expired = members.filter((m) => getStatus(m.expiryDate) === "Expired").length;

  // Money received this month ("2026-12")
  const thisMonth = today().slice(0, 7);
  const revenue = members
    .flatMap((m) => m.payments)
    .filter((p) => p.date.startsWith(thisMonth))
    .reduce((sum, p) => sum + p.amount, 0);

  // Demo data for testing and presentation
  function addSampleMembers() {
    addMember({ name: "Ali Khan", phone: "0401234567", plan: 3, startDate: today(), amount: 120 });
    addMember({ name: "Sara Virtanen", phone: "0407654321", plan: 1, startDate: addMonths(today(), -1), amount: 40 });
    addMember({ name: "John Smith", phone: "0409998887", plan: 1, startDate: addMonths(today(), -2), amount: 40 });
  }

  // Conditional rendering: empty state when there are no members yet
  if (members.length === 0) {
    return (
      <div>
        <h1>Dashboard</h1>
        <div className="card">
          <p>No members yet.</p>
          <Link className="btn" to="/members/new">Add first member</Link>{" "}
          <button className="btn btn-light" onClick={addSampleMembers}>Add sample members</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1>Dashboard</h1>

      <div className="stats">
        <StatCard label="Total members" value={members.length} />
        <StatCard label="Active" value={active} />
        <StatCard label="Expiring soon" value={expiringSoon.length} />
        <StatCard label="Expired" value={expired} />
        <StatCard label="Paid this month" value={`€${revenue}`} />
      </div>

      <h2>Expiring in the next 7 days</h2>
      {expiringSoon.length === 0 ? (
        <p className="muted">No memberships are expiring soon.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Expiry date</th>
              <th>Days left</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {expiringSoon.map((m) => (
              <tr key={m.id}>
                <td><Link to={`/members/${m.id}`}>{m.name}</Link></td>
                <td>{m.expiryDate}</td>
                <td>{daysLeft(m.expiryDate)}</td>
                <td><StatusBadge expiryDate={m.expiryDate} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Dashboard;
