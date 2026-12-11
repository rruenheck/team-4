import bcrypt from "bcrypt";
import { connectToMongoDB, disconnectFromMongoDB } from "./db.js";
import * as user from "./repository/user.js";

const email = "admin@example.com";
const password = "team4!";

try {
  await connectToMongoDB();

  let account = await user.findUser(email);

  if (!account) {
    const passwordHash = await bcrypt.hash(password, 10);

    const id = await user.create({
      name: "Admin",
      email,
      passwordHash,
    });

    account = await user.findById(id);
  }

  const admin = await user.updateById(account._id.toString(), {
    "role.admin": true,
  });

  if (!admin || admin.role?.admin !== true) {
    throw new Error("Could not prepare the admin account.");
  }

  console.log(`Admin account ready: ${email}`);
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
} finally {
  await disconnectFromMongoDB();
}
