require("dotenv").config();
require("./config/db");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function seed() {
  // Wait for mongoose to connect
  await new Promise((resolve) => setTimeout(resolve, 3000));

  const email = "saiprasannamadduri2023@gmail.com";
  const password = "Admin@123";

  const existing = await User.findOne({ username: email });
  if (existing) {
    console.log("Admin user already exists:", email);
    process.exit(0);
  }

  const hash = await bcrypt.hash(password, 10);
  await User.create({
    username: email,
    name: "Admin",
    password: hash,
    role: "admin",
    blocked: false,
    warnings: 0,
    riskLevel: "LOW",
    riskScore: 0
  });

  console.log("✅ Admin user created!");
  console.log("   Email   :", email);
  console.log("   Password: Admin@123");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
