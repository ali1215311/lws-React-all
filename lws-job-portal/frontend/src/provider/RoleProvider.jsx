import { useState } from "react";
import { RoleContext } from "../contexts";

const RoleProvider = ({ children }) => {
  const [role, setRole] = useState("USER");
  return <RoleContext value={{ role, setRole }}>{children}</RoleContext>;
};
export default RoleProvider;
