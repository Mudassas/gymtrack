import { getStatus } from "../utils/dates";

const classes = {
  Active: "badge badge-active",
  "Expiring soon": "badge badge-expiring",
  Expired: "badge badge-expired",
};

// Shows a coloured label: Active / Expiring soon / Expired
const StatusBadge = ({ expiryDate }) => {
  const status = getStatus(expiryDate);
  return <span className={classes[status]}>{status}</span>;
};

export default StatusBadge;
