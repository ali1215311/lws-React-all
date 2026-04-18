import { Building2, UserPlus } from "lucide-react";
import CompanyBenefits from "../components/CompanyBenefits";
import FeatureHighlights from "../components/FeatureHighlights";
import RegistrationCard from "../components/RegistrationCard";
import RoleToggle from "../components/RoleToggle";
import { useRole } from "../hooks/useRole";

const RegistrationPage = () => {
  const { role } = useRole();
  return (
    <>
      <div className="mx-auto max-w-2xl">
        {role === "USER" ? (
          <div className="mb-8 text-center">
            <div className="border-primary/60 mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full border-2">
              <UserPlus className="text-primary h-8 w-8" />
            </div>
            <h1 className="mb-3 text-4xl font-bold tracking-tight">
              Create Your Account
            </h1>
            <p className="text-muted-foreground text-lg">
              Join thousands of professionals finding their dream jobs
            </p>
          </div>
        ) : (
          <div className="mb-8 text-center">
            <div className="border-primary/60 mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full border-2">
              <Building2 className="text-primary h-8 w-8" />
            </div>
            <h1 className="mb-3 text-4xl font-bold tracking-tight">
              Register Your Company
            </h1>
            <p className="text-muted-foreground text-lg">
              Start hiring top talent for your organization
            </p>
          </div>
        )}

        {/* <!-- Account Type Toggle --> */}
        <RoleToggle />

        {/* <!-- Registration Card --> */}

        <RegistrationCard />

        {/* <!-- Feature Highlights --> */}
        {role === "USER" ? <FeatureHighlights /> : <CompanyBenefits />}

        {role === "USER" && (
          <div className="mt-8 text-center">
            <p className="text-muted-foreground text-sm">
              By creating an account, you'll get access to thousands of job
              opportunities from top companies worldwide.
            </p>
          </div>
        )}
      </div>
    </>
  );
};
export default RegistrationPage;
