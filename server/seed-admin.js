import mongoose from "mongoose";
import config from "../config/config.js";
import User from "./models/user.model.js";

const ADMIN = {
  name: process.env.ADMIN_NAME || "Admin",
  email: process.env.ADMIN_EMAIL || "admin@myportfolio.com",
  password: process.env.ADMIN_PASSWORD || "Admin229!",
};

try {
  await mongoose.connect(config.mongoUri);
  let admin = await User.findOne({ email: ADMIN.email });
  if (admin) {
    admin.name = ADMIN.name;
    admin.password = ADMIN.password;
    admin.role = "admin";
    admin.updated = Date.now();
  } else {
    admin = new User({ ...ADMIN, role: "admin" });
  }
  await admin.save();
  console.log(`Admin account ready: ${ADMIN.email} (role: admin)`);
} catch (err) {
  console.error("Could not create the admin account:", err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
