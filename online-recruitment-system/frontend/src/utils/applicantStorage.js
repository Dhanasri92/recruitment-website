const STORAGE_KEY =
  "careerBridgeAdminApplicants";

const APPLICATION_STORAGE_KEY =
  "careerBridgeAdminApplications";

const PROFILE_STORAGE_KEY =
  "careerBridgeApplicantProfile";

const defaultApplicants = [
  {
    id: 101,
    name: "Riya Sharma",
    email: "riya.sharma@example.com",
    phone: "+91 98765 43210",
    location: "Hyderabad, India",
    education: "B.Tech in Computer Science",
    experience: "2 Years",
    skills: [
      "React",
      "JavaScript",
      "Node.js",
      "MongoDB",
    ],
    applications: 2,
    latestApplication: "Software Engineer",
    latestApplicationDate: "18 Aug 2026",
    latestStatus: "Pending",
    joinedOn: "10 Aug 2026",
    bio:
      "Software developer interested in building scalable web applications and solving real-world problems.",
  },
  {
    id: 102,
    name: "Arjun Patel",
    email: "arjun.patel@example.com",
    phone: "+91 91234 56789",
    location: "Chennai, India",
    education: "B.Sc in Statistics",
    experience: "2 Years",
    skills: [
      "Python",
      "SQL",
      "Excel",
      "Data Analysis",
    ],
    applications: 3,
    latestApplication: "Data Analyst",
    latestApplicationDate: "17 Aug 2026",
    latestStatus: "Shortlisted",
    joinedOn: "8 Aug 2026",
    bio:
      "Data-focused professional who enjoys discovering insights from structured and unstructured datasets.",
  },
  {
    id: 103,
    name: "Sneha Reddy",
    email: "sneha.reddy@example.com",
    phone: "+91 99887 77665",
    location: "Bangalore, India",
    education: "B.Tech in Information Technology",
    experience: "1.5 Years",
    skills: [
      "React",
      "CSS",
      "JavaScript",
      "Figma",
    ],
    applications: 2,
    latestApplication: "Frontend Developer",
    latestApplicationDate: "16 Aug 2026",
    latestStatus: "Pending",
    joinedOn: "6 Aug 2026",
    bio:
      "Frontend developer passionate about creating responsive, accessible, and engaging digital experiences.",
  },
  {
    id: 104,
    name: "Rahul Kumar",
    email: "rahul.kumar@example.com",
    phone: "+91 90123 45678",
    location: "Pune, India",
    education: "B.Des in Communication Design",
    experience: "3 Years",
    skills: [
      "Figma",
      "Wireframing",
      "Prototyping",
      "UI Design",
    ],
    applications: 4,
    latestApplication: "UI/UX Designer",
    latestApplicationDate: "15 Aug 2026",
    latestStatus: "Interview",
    joinedOn: "5 Aug 2026",
    bio:
      "Product designer focused on intuitive interfaces, design systems, and user-centered problem solving.",
  },
  {
    id: 105,
    name: "Ananya Singh",
    email: "ananya.singh@example.com",
    phone: "+91 93456 78901",
    location: "Mumbai, India",
    education: "B.Tech in Computer Engineering",
    experience: "2 Years",
    skills: [
      "Node.js",
      "Express",
      "MySQL",
      "REST APIs",
    ],
    applications: 1,
    latestApplication: "Backend Developer",
    latestApplicationDate: "14 Aug 2026",
    latestStatus: "Rejected",
    joinedOn: "4 Aug 2026",
    bio:
      "Backend-focused developer with an interest in API development, databases, and reliable server-side systems.",
  },
  {
    id: 106,
    name: "Vikram Rao",
    email: "vikram.rao@example.com",
    phone: "+91 97654 32109",
    location: "Hyderabad, India",
    education: "MBA in Business Analytics",
    experience: "2.5 Years",
    skills: [
      "Business Analysis",
      "SQL",
      "Excel",
      "Power BI",
    ],
    applications: 2,
    latestApplication: "Business Analyst",
    latestApplicationDate: "13 Aug 2026",
    latestStatus: "Pending",
    joinedOn: "3 Aug 2026",
    bio:
      "Business analyst with a focus on process improvement, stakeholder communication, and data-driven decisions.",
  },
  {
    id: 107,
    name: "Meera Nair",
    email: "meera.nair@example.com",
    phone: "+91 94567 89012",
    location: "Kochi, India",
    education: "B.Tech in Computer Science",
    experience: "3 Years",
    skills: [
      "Java",
      "Spring Boot",
      "SQL",
      "Git",
    ],
    applications: 3,
    latestApplication: "Software Engineer",
    latestApplicationDate: "12 Aug 2026",
    latestStatus: "Shortlisted",
    joinedOn: "1 Aug 2026",
    bio:
      "Software engineer experienced in backend development and collaborative product engineering environments.",
  },
];

function readApplicants() {
  try {
    const stored =
      localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return [...defaultApplicants];
    }

    const parsed = JSON.parse(stored);

    return Array.isArray(parsed)
      ? parsed
      : [...defaultApplicants];
  } catch {
    return [...defaultApplicants];
  }
}

function readApplications() {
  try {
    const stored =
      localStorage.getItem(
        APPLICATION_STORAGE_KEY,
      );

    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);

    return Array.isArray(parsed)
      ? parsed
      : [];
  } catch {
    return [];
  }
}

function readProfile() {
  try {
    const stored =
      localStorage.getItem(
        PROFILE_STORAGE_KEY,
      );

    if (!stored) {
      return null;
    }

    const parsed = JSON.parse(stored);

    return parsed &&
      typeof parsed === "object"
      ? parsed
      : null;
  } catch {
    return null;
  }
}

function saveApplicants(
  applicants,
) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(applicants),
  );
}

function profileToApplicantData(
  profile,
) {
  if (!profile) {
    return {
      name: "Demo Applicant",
      email: "applicant@careerbridge.com",
      phone: "Not provided",
      location: "Not provided",
      education: "Not specified",
      experience: "Not specified",
      skills: [],
      bio: "CareerBridge applicant.",
    };
  }

  const skills = Array.isArray(
    profile.skills,
  )
    ? profile.skills
    : typeof profile.skills ===
        "string"
      ? profile.skills
          .split(",")
          .map(
            (skill) =>
              skill.trim(),
          )
          .filter(Boolean)
      : [];

  return {
    name:
      profile.firstName ||
      profile.lastName
        ? `${profile.firstName || ""} ${profile.lastName || ""}`.trim()
        : "Demo Applicant",

    email:
      profile.email ||
      "applicant@careerbridge.com",

    phone:
      profile.phone ||
      "Not provided",

    location:
      profile.location ||
      "Not provided",

    education:
      profile.education ||
      "Not specified",

    experience:
      profile.experience ||
      "Not specified",

    skills,

    bio:
      profile.bio ||
      "CareerBridge applicant.",
  };
}

function buildApplicantFromApplications(
  existingApplicant,
  email,
  relatedApplications,
) {
  const profile =
    readProfile();

  const normalizedEmail =
    email
      .trim()
      .toLowerCase();

  const isDemoApplicant =
    normalizedEmail ===
    "applicant@careerbridge.com";

  const profileData =
    isDemoApplicant
      ? profileToApplicantData(
          profile,
        )
      : profileToApplicantData(
          null,
        );

  const safeSkills = Array.isArray(
    profileData.skills,
  )
    ? profileData.skills
    : [];

  const sortedApplications = [
    ...relatedApplications,
  ].reverse();

  const latestApplication =
    sortedApplications[0] ||
    null;

  return {
    id:
      existingApplicant?.id ||
      latestApplication?.applicantId ||
      `demo-${Date.now()}`,

    name:
      isDemoApplicant
        ? profileData.name
        : existingApplicant?.name ||
          latestApplication?.applicantName ||
          "Applicant",

    email:
      isDemoApplicant
        ? profileData.email
        : latestApplication?.email ||
          existingApplicant?.email ||
          email,

    phone:
      isDemoApplicant
        ? profileData.phone
        : latestApplication?.phone ||
          existingApplicant?.phone ||
          "Not provided",

    location:
      isDemoApplicant
        ? profileData.location
        : latestApplication?.location ||
          existingApplicant?.location ||
          "Not provided",

    education:
      isDemoApplicant
        ? profileData.education
        : latestApplication?.education ||
          existingApplicant?.education ||
          "Not specified",

    experience:
      isDemoApplicant
        ? profileData.experience
        : latestApplication?.experience ||
          existingApplicant?.experience ||
          "Not specified",

    skills:
      safeSkills.length > 0
        ? safeSkills
        : existingApplicant?.skills ||
          [],

    applications:
      relatedApplications.length,

    latestApplication:
      latestApplication?.jobTitle ||
      existingApplicant?.latestApplication ||
      "No application yet",

    latestApplicationDate:
      latestApplication?.appliedOn ||
      existingApplicant?.latestApplicationDate ||
      "—",

    latestStatus:
      latestApplication?.status ||
      existingApplicant?.latestStatus ||
      "Pending",

    joinedOn:
      existingApplicant?.joinedOn ||
      latestApplication?.appliedOn ||
      new Date().toLocaleDateString(
        "en-GB",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        },
      ),

    bio:
      isDemoApplicant
        ? profileData.bio
        : existingApplicant?.bio ||
          "CareerBridge applicant.",
  };
}

function synchronizeApplicantData() {
  const applicants =
    readApplicants();

  const applications =
    readApplications();

  const groupedApplications =
    new Map();

  applications.forEach(
    (application) => {
      const email =
        application.email
          ?.trim()
          .toLowerCase();

      if (!email) {
        return;
      }

      if (
        !groupedApplications.has(
          email,
        )
      ) {
        groupedApplications.set(
          email,
          [],
        );
      }

      groupedApplications
        .get(email)
        .push(application);
    },
  );

  const syncedApplicants = [
    ...applicants,
  ];

  groupedApplications.forEach(
    (
      relatedApplications,
      email,
    ) => {
      const existingIndex =
        syncedApplicants.findIndex(
          (applicant) =>
            applicant.email
              ?.trim()
              .toLowerCase() ===
            email,
        );

      const existingApplicant =
        existingIndex >= 0
          ? syncedApplicants[
              existingIndex
            ]
          : null;

      const synchronizedApplicant =
        buildApplicantFromApplications(
          existingApplicant,
          email,
          relatedApplications,
        );

      if (existingIndex >= 0) {
        syncedApplicants[
          existingIndex
        ] = synchronizedApplicant;
      } else {
        syncedApplicants.unshift(
          synchronizedApplicant,
        );
      }
    },
  );

  const profile =
    readProfile();

  const demoProfileData =
    profileToApplicantData(
      profile,
    );

  const demoIndex =
    syncedApplicants.findIndex(
      (applicant) =>
        applicant.email
          ?.toLowerCase() ===
        "applicant@careerbridge.com",
    );

  if (demoIndex >= 0) {
    const demoApplications =
      groupedApplications.get(
        "applicant@careerbridge.com",
      ) || [];

    const existingDemoApplicant =
      syncedApplicants[
        demoIndex
      ];

    syncedApplicants[
      demoIndex
    ] =
      buildApplicantFromApplications(
        existingDemoApplicant,
        "applicant@careerbridge.com",
        demoApplications,
      );
  } else if (profile) {
    syncedApplicants.unshift({
      id: `demo-profile-${Date.now()}`,
      name:
        demoProfileData.name,
      email:
        demoProfileData.email,
      phone:
        demoProfileData.phone,
      location:
        demoProfileData.location,
      education:
        demoProfileData.education,
      experience:
        demoProfileData.experience,
      skills:
        demoProfileData.skills,
      applications: 0,
      latestApplication:
        "No application yet",
      latestApplicationDate: "—",
      latestStatus: "Pending",
      joinedOn:
        new Date().toLocaleDateString(
          "en-GB",
          {
            day: "2-digit",
            month: "short",
            year: "numeric",
          },
        ),
      bio:
        demoProfileData.bio,
    });
  }

  saveApplicants(
    syncedApplicants,
  );

  return syncedApplicants;
}

export function getApplicants() {
  return synchronizeApplicantData();
}

export function getApplicantById(
  id,
) {
  const applicants =
    synchronizeApplicantData();

  return applicants.find(
    (applicant) =>
      String(applicant.id) ===
      String(id),
  );
}

export function findApplicantByEmail(
  email,
) {
  if (!email) {
    return null;
  }

  const applicants =
    synchronizeApplicantData();

  return applicants.find(
    (applicant) =>
      applicant.email
        ?.toLowerCase() ===
      email
        .trim()
        .toLowerCase(),
  );
}

export function createOrUpdateApplicant(
  applicationData,
) {
  const applicants =
    readApplicants();

  const normalizedEmail =
    applicationData.email
      ?.trim()
      .toLowerCase();

  if (!normalizedEmail) {
    return applicants;
  }

  const relatedApplications =
    readApplications().filter(
      (application) =>
        application.email
          ?.trim()
          .toLowerCase() ===
        normalizedEmail,
    );

  const existingIndex =
    applicants.findIndex(
      (applicant) =>
        applicant.email
          ?.trim()
          .toLowerCase() ===
        normalizedEmail,
    );

  const existingApplicant =
    existingIndex >= 0
      ? applicants[
          existingIndex
        ]
      : null;

  const updatedApplicant =
    buildApplicantFromApplications(
      existingApplicant,
      normalizedEmail,
      relatedApplications.length
        ? relatedApplications
        : [applicationData],
    );

  let updatedApplicants;

  if (existingIndex >= 0) {
    updatedApplicants = [
      ...applicants,
    ];

    updatedApplicants[
      existingIndex
    ] = updatedApplicant;
  } else {
    updatedApplicants = [
      updatedApplicant,
      ...applicants,
    ];
  }

  saveApplicants(
    updatedApplicants,
  );

  return updatedApplicants;
}

export function syncApplicantFromApplication(
  application,
) {
  return createOrUpdateApplicant(
    application,
  );
}

export function resetApplicants() {
  saveApplicants([
    ...defaultApplicants,
  ]);

  return [
    ...defaultApplicants,
  ];
}