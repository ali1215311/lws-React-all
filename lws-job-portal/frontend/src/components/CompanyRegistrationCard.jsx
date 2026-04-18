import CompanyRegistrationForm from "./auth/CompanyRegistrationForm";
import LoginModule from "./LoginModule";

const CompanyRegistrationCard = () => {
  return (
    <>
      <div className="card p-8 md:p-10">
        {/* <!-- Registration Form --> */}
        <CompanyRegistrationForm />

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

        {/* <!-- Sign In Link --> */}
        <LoginModule />
      </div>
    </>
  );
};
export default CompanyRegistrationCard;
