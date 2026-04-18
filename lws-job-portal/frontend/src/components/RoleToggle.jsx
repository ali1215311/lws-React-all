import { Building2, User } from "lucide-react";
import { useRole } from "../hooks/useRole";
const RoleToggle = () => {
  const { role, setRole } = useRole();

  return (
    <>
      <div className="w-full text-center">
        <div className="card mx-auto mb-8 inline-flex w-full max-w-md p-2">
          <div className="grid w-full grid-cols-2 gap-2">
            <button
              className={`btn text-center ${role === "USER" ? "btn-primary" : "btn-ghost"}`}
              onClick={() => {
                setRole("USER");
              }}
            >
              <User className="mr-2 h-4 w-4" />
              Job Seeker
            </button>
            <button
              className={`btn text-center ${role === "COMPANY" ? "btn-primary" : "btn-ghost"}`}
              onClick={() => {
                setRole("COMPANY");
              }}
            >
              <Building2 className="mr-2 h-4 w-4" />
              Employer
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
export default RoleToggle;
