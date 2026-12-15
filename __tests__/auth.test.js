import { beforeEach, expect, jest, test } from "@jest/globals";

jest.unstable_mockModule("../repository/user.js", () => ({
  findUser: jest.fn(),
  create: jest.fn(),
  findById: jest.fn(),
  updateById: jest.fn(),
  getAll: jest.fn(),
}));

jest.unstable_mockModule("bcrypt", () => ({
  default: { compare: jest.fn(), hash: jest.fn() },
}));

const { register, login } = await import("../service/auth.js");

const user = await import("../repository/user.js");
const { default: bcrypt } = await import("bcrypt");

beforeEach(() => {
  jest.resetAllMocks();
});

test("register rejects a missing email", async () => {
  await expect(
    register({ name: "Test User", password: "123pass!" }),
  ).rejects.toThrow("Email and password required");
});

test("register rejects a missing password", async () => {
  await expect(
    register({ name: "Test User", email: "example@test.com" }),
  ).rejects.toThrow("Email and password required");
});

test("register rejects an existing email", async () => {
  user.findUser.mockResolvedValueOnce({
    email: "example@test.com",
  });

  await expect(
    register({
      name: "Test User",
      email: "example@test.com",
      password: "123pass!",
      confirmPassword: "123pass!",
    }),
  ).rejects.toThrow("Email already registered");

  expect(user.create).not.toHaveBeenCalled();
});

test("register saves a new user with a hashed password", async () => {
  user.findUser.mockResolvedValueOnce(null);
  bcrypt.hash.mockResolvedValueOnce("fake-hash");
  user.create.mockResolvedValueOnce("user-123");

  const result = await register({
    name: "Test User",
    email: "example@test.com",
    password: "123pass!",
    confirmPassword: "123pass!",
  });

  expect(bcrypt.hash).toHaveBeenCalledWith("123pass!", 10);

  expect(user.create).toHaveBeenCalledWith({
    name: "Test User",
    email: "example@test.com",
    passwordHash: "fake-hash",
  });

  expect(result).toEqual({
    id: "user-123",
    name: "Test User",
    email: "example@test.com",
  });
});

test("login rejects a missing email", async () => {
  await expect(login({ password: "123pass!" })).rejects.toThrow(
    "Email and password required",
  );
});

test("login rejects a missing password", async () => {
  await expect(login({ email: "example@test.com" })).rejects.toThrow(
    "Email and password required",
  );
});

test("login rejects an unregistered email", async () => {
  user.findUser.mockResolvedValueOnce(null);

  await expect(
    login({
      email: "example@test.com",
      password: "123pass!",
    }),
  ).rejects.toThrow("Email not registered");
});

test("login rejects an incorrect password", async () => {
  user.findUser.mockResolvedValueOnce({
    passwordHash: "fake-hash",
  });

  bcrypt.compare.mockResolvedValueOnce(false);

  await expect(
    login({
      email: "example@test.com",
      password: "wrong-password",
    }),
  ).rejects.toThrow("Invalid password");
});

test("login works for valid credentials", async () => {
  user.findUser.mockResolvedValueOnce({
    _id: "user-123",
    name: "Test User",
    email: "example@test.com",
    passwordHash: "fake-hash",
    banned: false,
  });

  bcrypt.compare.mockResolvedValueOnce(true);

  const result = await login({
    email: "example@test.com",
    password: "123pass!",
  });

  expect(result).toEqual({
    id: "user-123",
    name: "Test User",
    email: "example@test.com",
  });
});

test("login rejects a banned account", async () => {
  user.findUser.mockResolvedValueOnce({
    _id: "user-123",
    passwordHash: "something",
    banned: true,
  });

  bcrypt.compare.mockResolvedValueOnce(true);

  await expect(
    login({
      email: "example@test.com",
      password: "123pass!",
    }),
  ).rejects.toMatchObject({
    status: 403,
    message: "This account has been banned",
  });
});
