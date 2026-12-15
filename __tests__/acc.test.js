import { beforeEach, expect, jest, test } from "@jest/globals";

jest.unstable_mockModule("../repository/user.js", () => ({
  findUser: jest.fn(),
  create: jest.fn(),
  findById: jest.fn(),
  updateById: jest.fn(),
  getAll: jest.fn(),
}));

const { getAccount, updateName, setBanned } =
  await import("../service/account.js");

const user = await import("../repository/user.js");

beforeEach(() => {
  jest.resetAllMocks();
});

test("getAccount returns null when the account is missing", async () => {
  user.findById.mockResolvedValueOnce(null);
  const result = await getAccount("missing");
  expect(result).toBeNull();
});

test("updateName only works for the owner of the account or an admin and rejects other users", async () => {
  const account = {
    _id: "account123",
    name: "john cena",
    email: "cena@test.com",
    role: { member: true, admin: false },
  };

  const admin = {
    _id: "admin123",
    name: "admin",
    email: "admin@test.com",
    role: { member: true, admin: true },
  };

  const badAcc = {
    _id: "badguyacc",
    name: "badguy",
    email: "reallybad@test.com",
    role: { member: true, admin: false },
  };

  const updatedAccount = { ...account, name: "New Name" };

  user.findById.mockResolvedValueOnce(account);
  user.updateById.mockResolvedValueOnce(updatedAccount);

  await expect(
    updateName(account._id, account._id, "New Name"),
  ).resolves.toBeUndefined();

  user.findById.mockResolvedValueOnce(account).mockResolvedValueOnce(admin);
  user.updateById.mockResolvedValueOnce(updatedAccount);

  await expect(
    updateName(account._id, admin._id, "New Name"),
  ).resolves.toBeUndefined();

  user.findById.mockResolvedValueOnce(account).mockResolvedValueOnce(badAcc);
  user.updateById.mockClear();

  await expect(
    updateName(account._id, badAcc._id, "New Name"),
  ).rejects.toMatchObject({
    status: 403,
    message: "You cannot edit another person's account",
  });
  expect(user.updateById).not.toHaveBeenCalled();
});

// Note: for the following banning checks, the interface is on the game page but the actual implementation is in account.js in the service layer
test("an admin can ban and unban another user", async () => {
  const admin = {
    _id: "admin123",
    role: { admin: true },
  };

  const account = {
    _id: "user123",
    name: "Test User",
    email: "example@test.com",
    role: { admin: false },
  };

  user.findById.mockResolvedValueOnce(admin);
  user.updateById.mockResolvedValueOnce({
    ...account,
    banned: true,
  });

  const bannedAccount = await setBanned(account._id, admin._id, true);

  expect(bannedAccount.banned).toBe(true);

  expect(user.updateById).toHaveBeenCalledWith(account._id, {
    banned: true,
  });

  user.findById.mockResolvedValueOnce(admin);
  user.updateById.mockResolvedValueOnce({
    ...account,
    banned: false,
  });

  const unbannedAccount = await setBanned(account._id, admin._id, false);

  expect(unbannedAccount.banned).toBe(false);

  expect(user.updateById).toHaveBeenCalledWith(account._id, {
    banned: false,
  });
});

test("a non-admin cannot ban another user", async () => {
  user.findById.mockResolvedValueOnce({
    _id: "user123",
    role: { admin: false },
  });

  await expect(setBanned("other123", "user123", true)).rejects.toMatchObject({
    status: 403,
    message: "Only admins can ban users",
  });

  expect(user.updateById).not.toHaveBeenCalled();
});
