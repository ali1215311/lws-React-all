import { Link } from "react-router";

const LoginModule = () => {
  return (
    <>
      <div className="text-muted-foreground mt-8 text-center text-sm">
        Already have an account?
        <Link to="/login" className="text-primary font-medium hover:underline">
          Sign in
        </Link>
      </div>
    </>
  );
};
export default LoginModule;
