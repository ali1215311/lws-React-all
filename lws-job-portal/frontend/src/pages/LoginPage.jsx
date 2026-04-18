import { LogIn } from "lucide-react";
import LoginCard from "../components/auth/LoginCard";
import RoleToggle from "../components/RoleToggle";

const LoginPage = () => {
  return (
    <>
      <div className="mx-auto max-w-md">
        <div className="mb-8 text-center">
          <div className="border-primary/60 mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full border-2">
            <LogIn className="text-primary h-8 w-8" />
          </div>
          <h1 className="mb-3 text-4xl font-bold tracking-tight">
            Welcome Back
          </h1>
          <p className="text-muted-foreground text-lg">
            Sign in to access your account
          </p>
        </div>

        <RoleToggle />
        <LoginCard />

        <div className="mt-6 text-center">
          <div className="text-muted-foreground flex items-center justify-center gap-2 text-sm">
            <i data-lucide="shield-check" className="h-4 w-4"></i>
            <p>
              Your information is protected with industry-standard encryption
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
export default LoginPage;
