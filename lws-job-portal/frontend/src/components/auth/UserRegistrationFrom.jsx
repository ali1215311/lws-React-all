import { Calendar, Lock, Mail, Phone, User, UserPlus } from "lucide-react";
const UserRegistrationFrom = () => {
  return (
    <>
      <form className="space-y-5">
        {/* <!-- Name Fields Row --> */}
        <div className="space-y-2">
          <label htmlFor="name" className="label">
            Name <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <User className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
            <input
              type="text"
              id="name"
              name="name"
              className="input pl-10"
              placeholder="John"
              required
            />
          </div>
        </div>

        {/* <!-- Email & Phone Row --> */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="email" className="label">
              Email Address
              <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Mail className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
              <input
                type="email"
                id="email"
                name="email"
                className="input pl-10"
                placeholder="john.doe@example.com"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="phone" className="label">
              Phone Number
              <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Phone className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
              <input
                type="tel"
                id="phone"
                name="phone"
                className="input pl-10"
                placeholder="+1 (555) 000-0000"
                required
              />
            </div>
          </div>
        </div>

        {/* <!-- Job Title & Experience Row --> */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="experience" className="label">
              Years of Experience
            </label>
            <div className="relative">
              <Calendar className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
              <select id="experience" name="experience" className="input pl-10">
                <option value="">Select experience level</option>
                <option value="entry">Entry Level (0-2 years)</option>
                <option value="mid">Mid Level (3-5 years)</option>
                <option value="senior">Senior (6-10 years)</option>
                <option value="expert">Expert (10+ years)</option>
              </select>
            </div>
          </div>
        </div>

        {/* <!-- Password Fields Row --> */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="password" className="label">
              Password
              <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Lock className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
              <input
                type="password"
                id="password"
                name="password"
                className="input pr-10 pl-10"
                placeholder="Create a strong password"
                required
              />
              <button
                type="button"
                className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2"
                // onclick="togglePassword('password')"
              >
                <i data-lucide="eye" className="h-4 w-4"></i>
              </button>
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="label">
              Confirm Password
              <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Lock className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                className="input pr-10 pl-10"
                placeholder="Re-enter your password"
                required
              />
              <button
                type="button"
                className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2"
                // onclick="togglePassword('confirmPassword')"
              >
                <i data-lucide="eye" className="h-4 w-4"></i>
              </button>
            </div>
          </div>
        </div>
        <p className="text-muted-foreground -mt-2 text-xs">
          Password must be at least 8 characters with letters and numbers
        </p>

        {/* <!-- Terms and Conditions --> */}
        <div className="flex items-start gap-2">
          <input
            type="checkbox"
            id="terms"
            name="terms"
            className="border-border text-primary focus:ring-ring mt-1 h-4 w-4 rounded"
            required
          />
          <label htmlFor="terms" className="text-muted-foreground text-sm">
            I agree to the
            <a href="#" className="text-primary hover:underline">
              Terms of Service
            </a>
            and
            <a href="#" className="text-primary hover:underline">
              Privacy Policy
            </a>
          </label>
        </div>

        {/* <!-- Newsletter Subscription --> */}

        {/* <!-- Submit Button --> */}
        <button
          type="submit"
          className="btn btn-primary mt-2 h-11 w-full text-base"
        >
          <UserPlus className="mr-2 h-4 w-4" />
          Create Account
        </button>
      </form>
    </>
  );
};
export default UserRegistrationFrom;
