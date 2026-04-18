import { Briefcase } from "lucide-react";
import { Link, useLocation } from "react-router";

import GuestHeaderLinks from "./GuestHeaderLinks";
import LoginPageHeaderLinks from "./LoginPageHeaderLinks";
import RegistrationPageHeaderLinks from "./RegistrationPageHeaderLinks";

const Header = () => {
  const location = useLocation();
  let headerLinks;

  switch (location.pathname) {
    case "/":
      headerLinks = <GuestHeaderLinks />;
      break;
    case "/login":
      headerLinks = <LoginPageHeaderLinks />;
      break;
    case "/register":
      headerLinks = <RegistrationPageHeaderLinks />;
      break;
  }

  return (
    <>
      <header className="bg-background/95 supports-backdrop-filter:bg-background/60 border-border sticky top-0 z-50 w-full border-b backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center space-x-2">
              <Briefcase className="text-primary h-8 w-8" />
              <span className="text-xl font-bold">LWS Job Portal</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">{headerLinks}</div>
        </div>
      </header>
    </>
  );
};
export default Header;
