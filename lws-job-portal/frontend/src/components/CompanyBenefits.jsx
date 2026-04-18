import { ChartLine, Users, Zap } from "lucide-react";

const CompanyBenefits = () => {
  return (
    <>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="bg-muted/50 flex items-start gap-3 rounded-lg p-4">
          <div className="bg-primary/10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
            <Users className="text-primary h-5 w-5" />
          </div>
          <div>
            <h3 className="mb-1 text-sm font-semibold">Access Top Talent</h3>
            <p className="text-muted-foreground text-xs">
              Connect with thousands of qualified candidates actively looking
              for opportunities
            </p>
          </div>
        </div>
        <div className="bg-muted/50 flex items-start gap-3 rounded-lg p-4">
          <div className="bg-primary/10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
            <Zap className="text-primary h-5 w-5" />
          </div>
          <div>
            <h3 className="mb-1 text-sm font-semibold">Easy Job Posting</h3>
            <p className="text-muted-foreground text-xs">
              Post jobs in minutes with our intuitive interface and smart
              templates
            </p>
          </div>
        </div>
        <div className="bg-muted/50 flex items-start gap-3 rounded-lg p-4">
          <div className="bg-primary/10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
            <ChartLine className="text-primary h-5 w-5" />
          </div>
          <div>
            <h3 className="mb-1 text-sm font-semibold">Smart Analytics</h3>
            <p className="text-muted-foreground text-xs">
              Track applications and optimize your hiring with detailed insights
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
export default CompanyBenefits;
