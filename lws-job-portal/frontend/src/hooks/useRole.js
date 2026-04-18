import { useContext } from "react";
import { RoleContext } from "../contexts";

export const useRole = () => {
  return useContext(RoleContext);
};
