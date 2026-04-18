import { Link } from "react-router";

const LoginPageHeader = () => {
  return (
    <>
      <span className="text-muted-foreground text-sm">
        Don't have an account?
      </span>
      <Link to="register" className="btn btn-ghost text-sm">
        Sign Up
      </Link>
    </>
  );
};
export default LoginPageHeader;
