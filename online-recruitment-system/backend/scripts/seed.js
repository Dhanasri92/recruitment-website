require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");
const Job = require("../models/Job");
const Application = require("../models/Application");

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    await User.deleteMany({});
    await Job.deleteMany({});
    await Application.deleteMany({});

    const admin = await User.create({
      firstName: "CareerBridge",
      lastName: "Admin",
      email: "admin@careerbridge.com",
      phone: "+91 90000 00001",
      password: "Admin@123",
      role: "admin",
    });

    const applicant = await User.create({
      firstName: "Demo",
      lastName: "Applicant",
      email: "applicant@careerbridge.com",
      phone: "+91 98765 43210",
      password: "Applicant@123",
      role: "applicant",
    });

    const jobs = await Job.insertMany([
      {
        title: "Software Engineer",
        company: "Atlas Technologies",
        location: "Hyderabad, India",
        category: "Software Development",
        type: "Full-time",
        experience: "2+ Years",
        salary: "₹6–10 LPA",
        description: "Build scalable applications and collaborate with product and engineering teams.",
        status: "Active",
      },
      {
        title: "Frontend Developer",
        company: "Nova Digital",
        location: "Bangalore, India",
        category: "Software Development",
        type: "Full-time",
        experience: "1–3 Years",
        salary: "₹5–8 LPA",
        description: "Create responsive and engaging web experiences using modern frontend technologies.",
        status: "Active",
      },
      {
        title: "Data Analyst",
        company: "InsightWorks",
        location: "Chennai, India",
        category: "Data & Analytics",
        type: "Full-time",
        experience: "1–2 Years",
        salary: "₹5–9 LPA",
        description: "Analyze business data and turn insights into meaningful recommendations.",
        status: "Active",
      },
    ]);

    await Application.create({
      applicant: applicant._id,
      applicantName: `${applicant.firstName} ${applicant.lastName}`,
      email: applicant.email,
      phone: applicant.phone,
      location: "Hyderabad, India",
      job: jobs[0]._id,
      jobTitle: jobs[0].title,
      company: jobs[0].company,
      coverLetter: "I am excited to apply for the Software Engineer position.",
      experience: "2 Years",
      education: "B.Tech in Computer Science",
      resume: "demo-resume.pdf",
      status: "Pending",
    });

    console.log("Seed data inserted successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }
};

seedData();
