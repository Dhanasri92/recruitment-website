const STORAGE_KEY = "careerBridgeAdminJobs";

const defaultJobs = [
  {
    id: 1,
    title: "Software Engineer",
    company: "Atlas Technologies",
    location: "Hyderabad, India",
    category: "Software Development",
    type: "Full-time",
    experience: "2+ Years",
    salary: "₹6–10 LPA",
    description:
      "Build scalable applications and collaborate with product and engineering teams.",
    applications: 28,
    posted: "18 Aug 2026",
    status: "Active",
  },
  {
    id: 2,
    title: "Frontend Developer",
    company: "Nova Digital",
    location: "Bangalore, India",
    category: "Software Development",
    type: "Full-time",
    experience: "1–3 Years",
    salary: "₹5–8 LPA",
    description:
      "Create responsive and engaging web experiences using modern frontend technologies.",
    applications: 19,
    posted: "17 Aug 2026",
    status: "Active",
  },
  {
    id: 3,
    title: "Data Analyst",
    company: "InsightWorks",
    location: "Chennai, India",
    category: "Data & Analytics",
    type: "Full-time",
    experience: "1–2 Years",
    salary: "₹5–9 LPA",
    description:
      "Analyze business data and turn insights into meaningful recommendations.",
    applications: 15,
    posted: "16 Aug 2026",
    status: "Active",
  },
  {
    id: 4,
    title: "UI/UX Designer",
    company: "PixelCraft Studio",
    location: "Pune, India",
    category: "Design & Creative",
    type: "Full-time",
    experience: "2–4 Years",
    salary: "₹4–8 LPA",
    description:
      "Design intuitive user experiences and collaborate with product teams.",
    applications: 11,
    posted: "15 Aug 2026",
    status: "Active",
  },
  {
    id: 5,
    title: "Backend Developer",
    company: "CloudSprint",
    location: "Hyderabad, India",
    category: "Software Development",
    type: "Full-time",
    experience: "2–4 Years",
    salary: "₹7–12 LPA",
    description:
      "Develop reliable backend services and APIs for high-scale applications.",
    applications: 23,
    posted: "12 Aug 2026",
    status: "Active",
  },
  {
    id: 6,
    title: "Business Analyst",
    company: "Vertex Consulting",
    location: "Mumbai, India",
    category: "Business",
    type: "Full-time",
    experience: "1–3 Years",
    salary: "₹6–9 LPA",
    description:
      "Work with stakeholders to understand business needs and improve processes.",
    applications: 9,
    posted: "10 Aug 2026",
    status: "Inactive",
  },
];

export function getJobs() {
  try {
    const storedJobs = localStorage.getItem(STORAGE_KEY);

    if (!storedJobs) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(defaultJobs),
      );

      return defaultJobs;
    }

    return JSON.parse(storedJobs);
  } catch {
    return defaultJobs;
  }
}

export function saveJobs(jobs) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(jobs),
  );
}

export function getJobById(id) {
  const jobs = getJobs();

  return jobs.find(
    (job) => job.id === Number(id),
  );
}

export function createJob(jobData) {
  const jobs = getJobs();

  const newJob = {
    ...jobData,
    id: Date.now(),
    applications: 0,
    posted: new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    status: "Active",
  };

  const updatedJobs = [
    newJob,
    ...jobs,
  ];

  saveJobs(updatedJobs);

  return newJob;
}

export function updateJob(id, jobData) {
  const jobs = getJobs();

  const updatedJobs = jobs.map((job) =>
    job.id === Number(id)
      ? {
          ...job,
          ...jobData,
        }
      : job,
  );

  saveJobs(updatedJobs);

  return updatedJobs.find(
    (job) => job.id === Number(id),
  );
}

export function deleteJob(id) {
  const jobs = getJobs();

  const updatedJobs = jobs.filter(
    (job) => job.id !== Number(id),
  );

  saveJobs(updatedJobs);

  return updatedJobs;
}

export function toggleJobStatus(id) {
  const jobs = getJobs();

  const updatedJobs = jobs.map((job) =>
    job.id === Number(id)
      ? {
          ...job,
          status:
            job.status === "Active"
              ? "Inactive"
              : "Active",
        }
      : job,
  );

  saveJobs(updatedJobs);

  return updatedJobs;
}

export function resetJobs() {
  saveJobs(defaultJobs);

  return defaultJobs;
}