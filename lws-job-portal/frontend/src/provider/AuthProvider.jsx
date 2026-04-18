import { useState } from "react";
import { AuthContext } from "../contexts";

const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({});
  return <AuthContext value={{ auth, setAuth }}>{children}</AuthContext>;
};
export default AuthProvider;
