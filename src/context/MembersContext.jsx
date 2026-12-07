import { createContext } from "react";

// A shared "box" that every page can read members from (no prop drilling)
const MembersContext = createContext();

export default MembersContext;
