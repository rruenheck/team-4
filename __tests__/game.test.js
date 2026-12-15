import { beforeEach, expect, jest, test } from "@jest/globals";

jest.unstable_mockModule("../repository/user.js", () => ({
  findUser: jest.fn(),
  create: jest.fn(),
  findById: jest.fn(),
  updateById: jest.fn(),
  getAll: jest.fn(),
}));

const { clickPet, buyItem, wieldItem } = await import("../service/game.js");

const user = await import("../repository/user.js");

beforeEach(() => {
  jest.resetAllMocks();
});

test("clicking the pet increases your points and money", async () => {
  user.updateById.mockResolvedValueOnce({
    points: 10,
    money: 10,
  });

  const result = await clickPet("user123");

  expect(user.updateById).toHaveBeenCalledWith("user123", {
    $inc: {
      points: 1,
      money: 1,
    },
  });

  expect(result.points).toBe(10);
  expect(result.money).toBe(10);
  expect(result.stage.id).toBe("halfhatched");
  expect(result.remaining).toBe(20);
});

test("buying an item deducts money and adds it to the inventory", async () => {
  user.findById.mockResolvedValueOnce({
    _id: "user123",
    money: 20,
    inventory: [],
  });

  user.updateById.mockResolvedValueOnce({
    money: 10,
    inventory: ["bow"],
  });

  await buyItem("user123", "bow");

  expect(user.updateById).toHaveBeenCalledWith("user123", {
    $inc: { money: -10 },
    $push: { inventory: "bow" },
  });
});

test("buying an item rejects insufficient funds", async () => {
  user.findById.mockResolvedValueOnce({
    _id: "user123",
    money: 5,
    inventory: [],
  });

  await expect(buyItem("user123", "bow")).rejects.toMatchObject({
    status: 400,
    message: "Not enough coins",
  });

  expect(user.updateById).not.toHaveBeenCalled();
});

test("a user cannot equip an item they do not own", async () => {
  user.findById.mockResolvedValueOnce({
    _id: "user123",
    inventory: [],
  });

  await expect(wieldItem("user123", "bow")).rejects.toMatchObject({
    status: 403,
    message: "You don't own that",
  });

  expect(user.updateById).not.toHaveBeenCalled();
});
