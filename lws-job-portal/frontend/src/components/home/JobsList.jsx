import { Building2, Clock, MapPin, Users } from "lucide-react";
import { Link } from "react-router";
import { formatDateString, formatSalaryRange } from "../../utils/jobUtils";

const JobsList = ({ jobsList }) => {
  return (
    <>
      <div className="grid gap-4 md:gap-6">
        {jobsList.map((job) => {
          return (
            <article
              key={job.id}
              className="card p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex flex-col gap-4 md:flex-row">
                {/* <!-- Company Logo --> */}
                <div className="shrink-0">
                  <div className="flex h-16 w-16 items-center justify-center rounded-lg">
                    {job.company?.logoUrl ? (
                      <img src={job.company?.logoUrl} alt={job.company?.name} />
                    ) : (
                      <Building2 className="text-primary h-8 w-8" />
                    )}
                  </div>
                </div>

                {/* <!-- Job Details --> */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="mb-1 text-lg font-semibold">
                        <Link to={`/${job.slug}`} className="hover:underline">
                          {job.title}
                        </Link>
                      </h3>
                      <div className="text-muted-foreground flex flex-wrap items-center gap-2 text-sm">
                        <Link
                          to="company-profile.html"
                          className="hover:text-primary font-medium"
                        >
                          {job?.company?.name}
                        </Link>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {job?.company?.location}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          Posted {formatDateString(job?.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground line-clamp-2 text-sm">
                    {job?.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    <span className="badge badge-secondary">{job?.type}</span>
                    <span className="badge badge-outline">{job?.location}</span>
                    {job?.skills.map((skill) => (
                      <span key={skill} className="badge badge-outline">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="flex items-center gap-4">
                      <span className="text-primary text-sm font-semibold">
                        {formatSalaryRange(job?.salaryMin, job?.salaryMax)}
                      </span>
                      <span className="text-muted-foreground flex items-center gap-1 text-xs">
                        <Users className="h-4 w-4" />
                        {job?.applicants > 0
                          ? `${job?.applicants} applicants`
                          : "No applications yet!"}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href="job-seeker/job-details.html"
                        className="btn btn-outline text-sm"
                      >
                        View Details
                      </a>
                      <button className="btn btn-primary text-sm">
                        Apply Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
};
export default JobsList;
