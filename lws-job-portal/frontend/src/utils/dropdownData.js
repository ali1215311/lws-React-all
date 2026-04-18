const optionsData = {
  sortOptions: {
    type: "single",
    data: [
      { label: "Most Recent", value: "recent" },
      { label: "Salary (High to Low)", value: "salary_high" },
      { label: "Salary (Low to High)", value: "salary_low" },
    ],
  },
  filterOptions: [
    {
      type: "multi",
      title: "Job Type",
      data: [
        { label: "Full-time", value: "Full-time" },
        { label: "Part-time", value: "Part-time" },
        { label: "Contract", value: "Contract" },
        { label: "Internship", value: "Internship" },
      ],
    },
    {
      type: "multi",
      title: "Experience Level",
      data: [
        { label: "Entry Level", value: "Entry" },
        { label: "Mid Level", value: "Mid" },
        { label: "Senior Level", value: "Senior" },
        { label: "Lead/Principal", value: "Lead" },
      ],
    },
    {
      type: "single",
      title: "Salary Range",
      data: [
        { label: "$0 - $50", value: { minSalary: 0, maxSalary: 50000 } },
        { label: "$50 - $100", value: { minSalary: 50000, maxSalary: 100000 } },
        {
          label: "$100 - $150",
          value: { minSalary: 100000, maxSalary: 150000 },
        },
        { label: "$150+", value: { minSalary: 150000, maxSalary: "" } },
      ],
    },
    {
      type: "multi",
      title: "Skills",
      data: [
        { label: "React Native", value: "React Native" },
        { label: "TypeScript", value: "TypeScript" },
        { label: "Mobile Development", value: "Mobile Development" },
        { label: "Python", value: "Python" },
        { label: "ML Basics", value: "ML Basics" },
        { label: "Data Processing", value: "Data Processing" },
        { label: "AWS", value: "AWS" },
        { label: "Kubernetes", value: "Kubernetes" },
        { label: "Terraform", value: "Terraform" },
        { label: "CI/CD", value: "CI/CD" },
        { label: "FastAPI", value: "FastAPI" },
        { label: "Docker", value: "Docker" },
        { label: "SQL", value: "SQL" },
        { label: "GCP", value: "GCP" },
        { label: "Cloud Architecture", value: "Cloud Architecture" },
        { label: "Java", value: "Java" },
        { label: "Spring Boot", value: "Spring Boot" },
        { label: "Vue.js", value: "Vue.js" },
        { label: "Node.js", value: "Node.js" },
        { label: "Linux", value: "Linux" },
        { label: "Bash", value: "Bash" },
        { label: "Networking", value: "Networking" },
        { label: "Automation", value: "Automation" },
        { label: "Airflow", value: "Airflow" },
        { label: "ETL", value: "ETL" },
        { label: "Rust", value: "Rust" },
        { label: "Microservices", value: "Microservices" },
        { label: "Distributed Systems", value: "Distributed Systems" },
      ],
    },
  ],
};

export default optionsData;
