import { Link } from "react-router";
import { useRole } from "../../hooks/useRole";
import LoginForm from "./LoginForm";

const LoginCard = () => {
  const { role } = useRole();

  return (
    <>
      <div className="card p-8 md:p-10">
        <LoginForm />

        {/* <!-- Divider --> */}
        <div className="relative my-8">
          <div
            className="absolute inset-0 flex items-center"
            aria-hidden="true"
          >
            <div className="border-border w-full border-t"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-card text-muted-foreground px-4 font-medium">
              Or continue with
            </span>
          </div>
        </div>

        <div className="text-muted-foreground mt-8 text-center text-sm">
          Don't have an account?
          <Link
            to="/register"
            className="text-primary font-medium hover:underline"
            id="signupLink"
          >
            {" "}
            {role === "USER" ? "Sign up as Job Seeker" : "Sign up as Employer"}
          </Link>
        </div>
      </div>
    </>
  );
};
export default LoginCard;
