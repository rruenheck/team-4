import * as user from "../repository/user.js";

export const getAccount = async (id) => {
  const savedUser = await user.findById(id);
  if (!savedUser) return null;

  return {
    // Fallbacks for older accounts that are missing these fields
    id: savedUser._id.toString(),
    name: savedUser.name,
    email: savedUser.email,
    money: savedUser.money ?? 0,
    points: savedUser.points ?? 0,
    inventory: savedUser.inventory ?? [],
    wielded: savedUser.wielded ?? null,
    banned: savedUser.banned ?? false,
    isAdmin: savedUser.role?.admin === true,
  };
};

const isAdmin = async (id) => {
  const actor = await user.findById(id);
  return actor?.role?.admin === true;
};

const isOwnerOrAdmin = async (account, id) => {
  if (account._id.toString() === id) return true;
  return isAdmin(id);
};

const accountNotFound = () => {
  const err = new Error("Account not found");
  err.status = 404;
  return err;
};

export const updateName = async (id, loggedInUserId, name) => {
  const account = await user.findById(id);
  if (!account) throw accountNotFound();

  if (!(await isOwnerOrAdmin(account, loggedInUserId))) {
    const err = new Error("You cannot edit another person's account");
    err.status = 403;
    throw err;
  }

  if (typeof name !== "string" || !name.trim()) {
    const err = new Error("Display name is required");
    err.status = 400;
    throw err;
  }

  const trimmedName = name.trim();

  const updatedUser = await user.updateById(id, {
    name: trimmedName,
  });

  if (!updatedUser) throw accountNotFound();
};

export const makeAdmin = async (id, loggedInUserId) => {
  if (!(await isAdmin(loggedInUserId))) {
    const err = new Error("Only admins can grant admin access");
    err.status = 403;
    throw err;
  }

  const updatedUser = await user.updateById(id, { "role.admin": true });

  if (!updatedUser) throw accountNotFound();

  return updatedUser;
};

const toListUser = (savedUser, loggedInUserId) => ({
  id: savedUser._id.toString(),
  name: savedUser.name,
  email: savedUser.email,
  banned: savedUser.banned ?? false,
  isAdmin: savedUser.role?.admin === true,
  isSelf: savedUser._id.toString() === loggedInUserId,
});

export const listUsers = async (loggedInUserId) => {
  if (!(await isAdmin(loggedInUserId))) {
    const err = new Error("Only admins can view the user list");
    err.status = 403;
    throw err;
  }

  const users = await user.getAll();
  return users.map((savedUser) => toListUser(savedUser, loggedInUserId));
};

export const setBanned = async (id, loggedInUserId, banned) => {
  if (!(await isAdmin(loggedInUserId))) {
    const err = new Error("Only admins can ban users");
    err.status = 403;
    throw err;
  }

  if (id === loggedInUserId) {
    const err = new Error("You cannot ban yourself");
    err.status = 400;
    throw err;
  }

  const updatedUser = await user.updateById(id, { banned });
  if (!updatedUser) throw accountNotFound();

  return toListUser(updatedUser, loggedInUserId);
};
