import bcrypt from "bcrypt";
import * as user from "../repository/user.js";

export const validateTextInput = (text) => {
  if (typeof text === "string" && text.length > 50) {
    const err = new Error("Text can not be more than 50 characters");
    err.status = 400;
    throw err;
  }
};

export const validatePassword = (password) => {
  if (password.length < 5) {
    const err = new Error("Password must be at least 5 characters long");
    err.status = 400;
    throw err;
  }

  if (!/[!@#$%&*?-_]/.test(password)) {
    const err = new Error("Password must contain at least one special character (!@#$%&*?-_)");
    err.status = 400;
    throw err;
  }
};

export const register = async ({ name, email, password, confirmPassword }) => {
  if (!email || !password) {
    const err = new Error("Email and password required");
    err.status = 400;
    throw err;
  }

  validateTextInput(name);
  validateTextInput(email);
  validateTextInput(password);
  validateTextInput(confirmPassword);

  validatePassword(password);

  if(!confirmPassword){
    const err = new Error("Password confirmation required");
    err.status = 400;
    throw err;
  }

  if (password !== confirmPassword){
    const err = new Error("Passwords do not match");
    err.status=400;
    throw err;
  }

  if (await user.findUser(email)) {
    const err = new Error("Email already registered");
    err.status = 409;
    throw err;
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const id = await user.create({ name, email, passwordHash });

  return { id, name, email };
};

export const login = async ({ name, email, password }) => {
  if (!email || !password) {
    const err = new Error("Email and password required");
    err.status = 400;
    throw err;
  }
  const savedUser = await user.findUser(email);
  if (!savedUser) {
    const err = new Error("Email not registered");
    err.status = 401;
    throw err;
  }
  const passwordValidation = await bcrypt.compare(
    password,
    savedUser.passwordHash,
  );
  if (!passwordValidation) {
    const err = new Error("Invalid password");
    err.status = 401;
    throw err;
  }
  return {
    id: savedUser._id.toString(),
    name: savedUser.name,
    email: savedUser.email,
  };
};
