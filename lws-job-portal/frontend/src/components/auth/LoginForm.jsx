import axios from "axios";
import { Eye, EyeClosed, Lock, LogIn, Mail } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../hooks/useAuth";
import { useRole } from "../../hooks/useRole";

const BASE_URL = import.meta.env.VITE_SERVER_BASE_URL;

const LoginForm = () => {
  const { role } = useRole();
  const [showPass, setShowPass] = useState(false);
  const { setAuth } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm();

  const handleTogglePass = () => {
    setShowPass(!showPass);
  };

  const handleFormSubmit = async (formData) => {
    const { email, password } = formData;
    try {
      const res = await axios.post(`${BASE_URL}/auth/login`, {
        email,
        password,
        role: role,
      });

      if (res.status === 200) {
        setAuth({ userData: res.data.data, token: res.data.token });
        console.log("Login successfull");
      }
    } catch (error) {
      if (error.response) {
        setError("root.serverError", {
          type: "server",
          message: error.response.data?.message || "Something went wrong!",
        });
      }
    }
  };
  return (
    <>
      <form className="space-y-5" onSubmit={handleSubmit(handleFormSubmit)}>
        {/* <!-- Email --> */}
        <div className="space-y-2">
          <label htmlFor="email" className="label">
            Email Address
            <span className="font-bold text-red-500"> *</span>
          </label>
          <div className="relative">
            <Mail className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
            <input
              {...register("email", {
                required: "Email is required!",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email format",
                },
              })}
              type="email"
              id="email"
              className={`input px-10 font-semibold ${errors.email && "ring-2 ring-red-500"}`}
              placeholder="you@example.com"
            />
          </div>
          {errors.email && (
            <span role="alert" className="text-sm font-semibold text-red-500">
              {errors.email.message}
            </span>
          )}
        </div>

        {/* <!-- Password --> */}
        <div className="space-y-2">
          <label htmlFor="password" className="label">
            Password
            <span className="font-bold text-red-500"> *</span>
          </label>
          <div className="relative">
            <Lock className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
            <input
              {...register("password", { required: "Password is required!" })}
              type={showPass ? "text" : "password"}
              id="password"
              className={`input px-10 font-semibold ${errors.password && "ring-2 ring-red-500"}`}
              placeholder="Enter your password"
            />
            <button
              type="button"
              className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2"
              onClick={handleTogglePass}
            >
              {showPass ? (
                <Eye className="h-4 w-4" />
              ) : (
                <EyeClosed className="h-4 w-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <span role="alert" className="text-sm font-semibold text-red-500">
              {errors.password.message}
            </span>
          )}
        </div>
        {!!errors.root?.serverError && (
          <p className="font-semibold text-red-500">
            {errors.root.serverError.message}
          </p>
        )}

        {/* <!-- Submit Button --> */}
        <button type="submit" className="btn btn-primary h-11 w-full text-base">
          <LogIn className="mr-2 h-4 w-4" />
          Sign In
        </button>
      </form>
    </>
  );
};
export default LoginForm;
