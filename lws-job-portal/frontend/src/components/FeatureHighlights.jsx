import { Bell, Briefcase, ShieldCheck } from "lucide-react";

const FeatureHighlights = () => {
  return (
    <>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="bg-muted/50 flex items-start gap-3 rounded-lg p-4">
          <div className="bg-primary/10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
            <Briefcase className="text-primary h-5 w-5" />
          </div>
          <div>
            <h3 className="mb-1 text-sm font-semibold">Thousands of Jobs</h3>
            <p className="text-muted-foreground text-xs">
              Access opportunities from top companies worldwide
            </p>
          </div>
        </div>
        <div className="bg-muted/50 flex items-start gap-3 rounded-lg p-4">
          <div className="bg-primary/10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
            <Bell className="text-primary h-5 w-5" />
          </div>
          <div>
            <h3 className="mb-1 text-sm font-semibold">Job Alerts</h3>
            <p className="text-muted-foreground text-xs">
              Get notified when new jobs match your profile
            </p>
          </div>
        </div>
        <div className="bg-muted/50 flex items-start gap-3 rounded-lg p-4">
          <div className="bg-primary/10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
            <ShieldCheck className="text-primary h-5 w-5" />
          </div>
          <div>
            <h3 className="mb-1 text-sm font-semibold">Secure & Private</h3>
            <p className="text-muted-foreground text-xs">
              Your data is protected with industry-standard security
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
export default FeatureHighlights;
