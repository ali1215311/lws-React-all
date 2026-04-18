import { Link } from "react-router";

const RegistrationPageHeaderLinks = () => {
  return (
    <>
      <span className="text-muted-foreground text-sm">
        Already have an account?
      </span>
      <Link to="login" className="btn btn-ghost text-sm">
        Sign In
      </Link>
    </>
  );
};
export default RegistrationPageHeaderLinks;
