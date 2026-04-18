import { useState } from "react";
import { RouteContext } from "../context";

const RouteProvider = ({ children }) => {
  const [route, setRoute] = useState("/home");
  const handleRouteChange = (r) => {
    setRoute(r);
  };
  return (
    <RouteContext value={{ route, handleRouteChange }}>{children}</RouteContext>
  );
};
export default RouteProvider;
