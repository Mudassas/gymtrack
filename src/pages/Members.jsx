import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import MembersContext from "../context/MembersContext";
import StatusBadge from "../components/StatusBadge";
import { getStatus } from "../utils/dates";

const Members = () => {
  const { members, loading, error } = useContext(MembersContext);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // Keep only members that match the search text and the status filter
  const shown = members
    .filter((m) => m.name.toLowerCase().includes(search.toLowerCase()))
    .filter((m) => filter === "All" || getStatus(m.expiryDate) === filter);

  return (
    <div>
      <h1>Members</h1>

      <div style={{ display: "flex", gap: 12 }}>
        <input
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ maxWidth: 200 }}>
          <option>All</option>
          <option>Active</option>
          <option>Expiring soon</option>
          <option>Expired</option>
        </select>
      </div>

      {/* Conditional rendering: loading, error, empty, or the table */}
      {loading ? (
        <p className="muted">Loading members...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : shown.length === 0 ? (
        <p className="muted">No members found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Plan</th>
              <th>Expiry date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {/* .map() turns each member into one table row */}
            {shown.map((m) => (
              <tr key={m.id}>
                <td><Link to={`/members/${m.id}`}>{m.name}</Link></td>
                <td>{m.phone}</td>
                <td>{m.plan} month(s)</td>
                <td>{m.expiryDate}</td>
                <td><StatusBadge expiryDate={m.expiryDate} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Members;
