import { Link } from "react-router";

const GuestHeaderLinks = () => {
  return (
    <>
      <Link to="login" className="btn btn-ghost text-sm">
        Sign In
      </Link>
      <Link to="register" className="btn btn-primary text-sm">
        Post a Job
      </Link>
    </>
  );
};
export default GuestHeaderLinks;
