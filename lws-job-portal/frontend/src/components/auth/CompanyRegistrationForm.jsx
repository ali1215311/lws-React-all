import {
  Briefcase,
  Building,
  Building2,
  Calendar,
  Eye,
  Globe,
  Lock,
  Mail,
  MapPin,
  Shield,
  Users,
} from "lucide-react";

const CompanyRegistrationForm = () => {
  return (
    <>
      <form className="space-y-6">
        {/* <!-- Company Information Section --> */}
        <div className="space-y-5">
          <div className="border-border flex items-center gap-2 border-b pb-2">
            <Building className="text-primary h-5 w-5" />
            <h2 className="text-lg font-semibold">Company Information</h2>
          </div>

          {/* <!-- Company Name --> */}
          <div className="space-y-2">
            <label htmlFor="companyName" className="label">
              Company Name
              <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Building2 className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
              <input
                type="text"
                id="companyName"
                name="companyName"
                className="input pl-10"
                placeholder="e.g., TechCorp Solutions"
                required
              />
            </div>
          </div>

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
                placeholder="john.doe@company.com"
                required
              />
            </div>
          </div>

          {/* <!-- Company Website & Industry Row --> */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="website" className="label">
                Company Website
                <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Globe className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                <input
                  type="url"
                  id="website"
                  name="website"
                  className="input pl-10"
                  placeholder="https://example.com"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="industry" className="label">
                Industry
                <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Briefcase className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                <select
                  id="industry"
                  name="industry"
                  className="input pl-10"
                  required
                >
                  <option value="">Select industry</option>
                  <option value="technology">Technology</option>
                  <option value="finance">Finance & Banking</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="education">Education</option>
                  <option value="retail">Retail & E-commerce</option>
                  <option value="manufacturing">Manufacturing</option>
                  <option value="consulting">Consulting</option>
                  <option value="marketing">Marketing & Advertising</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* <!-- Company Size & Founded Year Row --> */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="companySize" className="label">
                Company Size
              </label>
              <div className="relative">
                <Users className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                <select
                  id="companySize"
                  name="companySize"
                  className="input pl-10"
                >
                  <option value="">Select company size</option>
                  <option value="1-10">1-10 employees</option>
                  <option value="11-50">11-50 employees</option>
                  <option value="51-200">51-200 employees</option>
                  <option value="201-500">201-500 employees</option>
                  <option value="501-1000">501-1000 employees</option>
                  <option value="1000+">1000+ employees</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="foundedYear" className="label">
                Founded Year
              </label>
              <div className="relative">
                <Calendar className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
                <input
                  type="number"
                  id="foundedYear"
                  name="foundedYear"
                  className="input pl-10"
                  placeholder="e.g., 2010"
                  min="1800"
                  max="2025"
                />
              </div>
            </div>
          </div>

          {/* <!-- Company Location --> */}
          <div className="space-y-2">
            <label htmlFor="location" className="label">
              Headquarters Location
              <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <MapPin className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
              <input
                type="text"
                id="location"
                name="location"
                className="input pl-10"
                placeholder="City, Country"
                required
              />
            </div>
          </div>

          {/* <!-- Company Description --> */}
          <div className="space-y-2">
            <label htmlFor="description" className="label">
              Company Description
              <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              className="textarea min-h-30"
              placeholder="Tell us about your company, mission, and what makes it a great place to work..."
              required
            ></textarea>
            <p className="text-muted-foreground text-xs">
              Minimum 100 characters. This will be displayed on your company
              profile.
            </p>
          </div>
        </div>

        {/* <!-- Account Security Section --> */}
        <div className="space-y-5">
          <div className="border-border flex items-center gap-2 border-b pb-2">
            <Shield className="text-primary h-5 w-5" />
            <h2 className="text-lg font-semibold">Account Security</h2>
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
                  onclick="togglePassword('password')"
                >
                  <Eye className="h-4 w-4" />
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
                  onclick="togglePassword('confirmPassword')"
                >
                  <Eye className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
          <p className="text-muted-foreground -mt-2 text-xs">
            Password must be at least 8 characters with letters and numbers
          </p>
        </div>

        {/* <!-- Terms and Conditions --> */}
        <div className="space-y-3 pt-2">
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

          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              id="verified"
              name="verified"
              className="border-border text-primary focus:ring-ring mt-1 h-4 w-4 rounded"
              required
            />
            <label htmlFor="verified" className="text-muted-foreground text-sm">
              I confirm that I am an authorized representative of this company
              and have the right to register on its behalf
            </label>
          </div>

          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              id="updates"
              name="updates"
              className="border-border text-primary focus:ring-ring mt-1 h-4 w-4 rounded"
            />
            <label htmlFor="updates" className="text-muted-foreground text-sm">
              Send me product updates, hiring tips, and promotional offers via
              email
            </label>
          </div>
        </div>

        {/* <!-- Submit Button --> */}
        <button
          type="submit"
          className="btn btn-primary mt-2 h-11 w-full text-base"
        >
          <Building2 className="mr-2 h-4 w-4" />
          Register Company
        </button>
      </form>
    </>
  );
};
export default CompanyRegistrationForm;
