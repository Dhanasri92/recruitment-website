import {
  createOrUpdateApplicant,
  syncApplicantFromApplication,
} from "./applicantStorage";

const STORAGE_KEY =
  "careerBridgeAdminApplications";

const defaultApplications = [
  {
    id: 1,
    applicantId: 101,
    applicantName: "Riya Sharma",
    email: "riya.sharma@example.com",
    phone: "+91 98765 43210",
    location: "Hyderabad, India",
    jobId: 1,
    jobTitle: "Software Engineer",
    company: "Atlas Technologies",
    appliedOn: "18 Aug 2026",
    status: "Pending",
    experience: "2 Years",
    education: "B.Tech in Computer Science",
    resume: "riya-sharma-resume.pdf",
    coverLetter:
      "I am excited to apply for the Software Engineer position. My background in software development and problem solving makes me confident that I can contribute effectively to your team.",
  },
  {
    id: 2,
    applicantId: 102,
    applicantName: "Arjun Patel",
    email: "arjun.patel@example.com",
    phone: "+91 91234 56789",
    location: "Chennai, India",
    jobId: 3,
    jobTitle: "Data Analyst",
    company: "InsightWorks",
    appliedOn: "17 Aug 2026",
    status: "Shortlisted",
    experience: "2 Years",
    education: "B.Sc in Statistics",
    resume: "arjun-patel-resume.pdf",
    coverLetter:
      "I am interested in the Data Analyst position because I enjoy working with data and converting insights into meaningful business decisions.",
  },
  {
    id: 3,
    applicantId: 103,
    applicantName: "Sneha Reddy",
    email: "sneha.reddy@example.com",
    phone: "+91 99887 77665",
    location: "Bangalore, India",
    jobId: 2,
    jobTitle: "Frontend Developer",
    company: "Nova Digital",
    appliedOn: "16 Aug 2026",
    status: "Pending",
    experience: "1.5 Years",
    education:
      "B.Tech in Information Technology",
    resume: "sneha-reddy-resume.pdf",
    coverLetter:
      "I would love to contribute to Nova Digital by creating responsive and engaging user experiences while collaborating closely with the engineering team.",
  },
  {
    id: 4,
    applicantId: 104,
    applicantName: "Rahul Kumar",
    email: "rahul.kumar@example.com",
    phone: "+91 90123 45678",
    location: "Pune, India",
    jobId: 4,
    jobTitle: "UI/UX Designer",
    company: "PixelCraft Studio",
    appliedOn: "15 Aug 2026",
    status: "Interview",
    experience: "3 Years",
    education:
      "B.Des in Communication Design",
    resume: "rahul-kumar-resume.pdf",
    coverLetter:
      "I am passionate about creating accessible and intuitive digital experiences and would be excited to bring my design process to PixelCraft Studio.",
  },
  {
    id: 5,
    applicantId: 105,
    applicantName: "Ananya Singh",
    email: "ananya.singh@example.com",
    phone: "+91 93456 78901",
    location: "Mumbai, India",
    jobId: 5,
    jobTitle: "Backend Developer",
    company: "CloudSprint",
    appliedOn: "14 Aug 2026",
    status: "Rejected",
    experience: "2 Years",
    education:
      "B.Tech in Computer Engineering",
    resume: "ananya-singh-resume.pdf",
    coverLetter:
      "I am interested in backend engineering and have worked on API development, databases, and scalable application services.",
  },
  {
    id: 6,
    applicantId: 106,
    applicantName: "Vikram Rao",
    email: "vikram.rao@example.com",
    phone: "+91 97654 32109",
    location: "Hyderabad, India",
    jobId: 6,
    jobTitle: "Business Analyst",
    company: "Vertex Consulting",
    appliedOn: "13 Aug 2026",
    status: "Pending",
    experience: "2.5 Years",
    education:
      "MBA in Business Analytics",
    resume: "vikram-rao-resume.pdf",
    coverLetter:
      "I enjoy understanding business challenges, analyzing processes, and working with stakeholders to develop practical solutions.",
  },
  {
    id: 7,
    applicantId: 107,
    applicantName: "Meera Nair",
    email: "meera.nair@example.com",
    phone: "+91 94567 89012",
    location: "Kochi, India",
    jobId: 1,
    jobTitle: "Software Engineer",
    company: "Atlas Technologies",
    appliedOn: "12 Aug 2026",
    status: "Shortlisted",
    experience: "3 Years",
    education:
      "B.Tech in Computer Science",
    resume: "meera-nair-resume.pdf",
    coverLetter:
      "I am enthusiastic about software engineering and have experience building reliable applications and working in collaborative development teams.",
  },
];

function readApplications() {
  try {
    const storedApplications =
      localStorage.getItem(
        STORAGE_KEY,
      );

    if (!storedApplications) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(
          defaultApplications,
        ),
      );

      return [
        ...defaultApplications,
      ];
    }

    const parsedApplications =
      JSON.parse(
        storedApplications,
      );

    return Array.isArray(
      parsedApplications,
    )
      ? parsedApplications
      : [
          ...defaultApplications,
        ];
  } catch {
    return [
      ...defaultApplications,
    ];
  }
}

export function getApplications() {
  return readApplications();
}

export function saveApplications(
  applications,
) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(applications),
  );
}

export function getApplicationById(
  id,
) {
  const applications =
    readApplications();

  return applications.find(
    (application) =>
      application.id === Number(id),
  );
}

export function getApplicationsByApplicantEmail(
  email,
) {
  if (!email) {
    return [];
  }

  const normalizedEmail =
    email.trim().toLowerCase();

  return readApplications().filter(
    (application) =>
      application.email?.toLowerCase() ===
      normalizedEmail,
  );
}

export function hasAppliedToJob(
  email,
  jobId,
) {
  if (!email) {
    return false;
  }

  const normalizedEmail =
    email.trim().toLowerCase();

  return readApplications().some(
    (application) =>
      application.email?.toLowerCase() ===
        normalizedEmail &&
      application.jobId ===
        Number(jobId),
  );
}

export function createApplication(
  applicationData,
) {
  const applications =
    readApplications();

  const alreadyApplied =
    applications.some(
      (application) =>
        application.email
          ?.toLowerCase() ===
          applicationData.email
            ?.toLowerCase() &&
        application.jobId ===
          Number(
            applicationData.jobId,
          ),
    );

  if (alreadyApplied) {
    return {
      created: false,
      application:
        applications.find(
          (application) =>
            application.email
              ?.toLowerCase() ===
              applicationData.email
                ?.toLowerCase() &&
            application.jobId ===
              Number(
                applicationData.jobId,
              ),
        ),
    };
  }

  const newApplication = {
    id: Date.now(),

    applicantId:
      `demo-${Date.now()}`,

    applicantName:
      applicationData.applicantName,

    email:
      applicationData.email,

    phone:
      applicationData.phone,

    location:
      applicationData.location,

    jobId:
      Number(
        applicationData.jobId,
      ),

    jobTitle:
      applicationData.jobTitle,

    company:
      applicationData.company,

    appliedOn:
      applicationData.appliedOn ||
      new Date().toLocaleDateString(
        "en-GB",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        },
      ),

    status: "Pending",

    experience:
      applicationData.experience ||
      "Not specified",

    education:
      applicationData.education ||
      "Not specified",

    resume:
      applicationData.resume ||
      "Resume selected",

    coverLetter:
      applicationData.coverLetter ||
      "",
  };

  const updatedApplications = [
    newApplication,
    ...applications,
  ];

  saveApplications(
    updatedApplications,
  );

  createOrUpdateApplicant(
    newApplication,
  );

  return {
    created: true,
    application:
      newApplication,
  };
}

export function updateApplicationStatus(
  id,
  status,
) {
  const applications =
    readApplications();

  const updatedApplications =
    applications.map(
      (application) =>
        application.id ===
        Number(id)
          ? {
              ...application,
              status,
            }
          : application,
    );

  saveApplications(
    updatedApplications,
  );

  const updatedApplication =
    updatedApplications.find(
      (application) =>
        application.id ===
        Number(id),
    );

  if (updatedApplication) {
    syncApplicantFromApplication(
      updatedApplication,
    );
  }

  return updatedApplications;
}

export function resetApplications() {
  saveApplications([
    ...defaultApplications,
  ]);

  return [
    ...defaultApplications,
  ];
}