import { useRole } from "../hooks/useRole";
import CompanyRegistrationCard from "./CompanyRegistrationCard";
import UserRegistrationCard from "./UserRegistrationCard";

const RegistrationCard = () => {
  const { role } = useRole();
  return (
    <>
      {role === "USER" ? <UserRegistrationCard /> : <CompanyRegistrationCard />}
    </>
  );
};
export default RegistrationCard;
