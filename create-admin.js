import { connectToMongoDB, disconnectFromMongoDB } from "./db.js";
import * as user from "./repository/user.js";

const email = process.argv[2]?.trim();

if (!email) {
  console.error(
    "Could not create admin.\nFormat: npm run create-admin -- <email>",
  );
  process.exitCode = 1;
} else {
  try {
    await connectToMongoDB();

    const account = await user.findUser(email);

    if (!account) {
      throw new Error("Account not found, register this email first.");
    }

    const updatedAccount = await user.updateById(account._id.toString(), {
      "role.admin": true,
    });

    if (!updatedAccount || updatedAccount.role?.admin !== true) {
      throw new Error("Could not grant admin access.");
    }

    console.log(`Admin access granted to ${updatedAccount.email}`);
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  } finally {
    await disconnectFromMongoDB();
  }
}
