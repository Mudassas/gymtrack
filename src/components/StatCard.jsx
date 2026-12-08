// One number box on the Dashboard.
// The colour is chosen from the label, so the Dashboard code stays the same.
const tones = {
  "Total members": "tone-blue",
  Active: "tone-green",
  "Expiring soon": "tone-amber",
  Expired: "tone-red",
  "Paid this month": "tone-orange",
};

const StatCard = ({ label, value }) => {
  const tone = tones[label] || "tone-blue";
  return (
    <div className={`card stat-card ${tone}`}>
      <div className="stat-label">
        <span className="stat-dot" />
        {label}
      </div>
      <div className="stat-value">{value}</div>
    </div>
  );
};

export default StatCard;
