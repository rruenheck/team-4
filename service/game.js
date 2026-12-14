import * as user from "../repository/user.js";
import { getAccount, listUsers } from "./account.js";
import { getStage, pointsToNextStage, ITEMS } from "../data/game.js";

export const getGame = async (userId) => {
  const account = await getAccount(userId);

  if (!account) {
    const error = new Error("Account not found");
    error.status = 404;
    throw error;
  }

  return {
    account,
    stage: getStage(account.points),
    remaining: pointsToNextStage(account.points),
    owned: account.inventory.map((id) => ITEMS[id]).filter(Boolean),
    items: Object.values(ITEMS),
    wieldedItem: ITEMS[account.wielded] ?? null,
    users: account.isAdmin ? await listUsers(account.id) : null,
  };
};

export const clickPet = async (userId) => {
  const updatedUser = await user.updateById(userId, {
    $inc: {
      points: 1,
      money: 1,
    },
  });

  if (!updatedUser) {
    const error = new Error("Account not found");
    error.status = 404;
    throw error;
  }

  const points = updatedUser.points;

  return {
    points,
    money: updatedUser.money,
    stage: getStage(points),
    remaining: pointsToNextStage(points),
  };
};

const gameError = (status, message) => {
  const err = new Error(message);
  err.status = status;
  return err;
};

const getItem = (itemId) => {
  if (!Object.hasOwn(ITEMS, itemId)) throw gameError(404, "Item not found");
  return ITEMS[itemId];
};

export const buyItem = async (userId, itemId) => {
  const item = getItem(itemId);
  const account = await getAccount(userId);
  if (!account) throw gameError(404, "Account not found");
  if (account.inventory.includes(item.id))
    throw gameError(400, "You already own that");
  if (account.money < item.price) throw gameError(400, "Not enough coins");

  await user.updateById(userId, {
    $inc: { money: -item.price },
    $push: { inventory: item.id },
  });
};

export const wieldItem = async (userId, itemId) => {
  const item = getItem(itemId);
  const account = await getAccount(userId);
  if (!account) throw gameError(404, "Account not found");
  if (!account.inventory.includes(item.id))
    throw gameError(403, "You don't own that");

  // Clicking the wielded item again takes it off
  const wielded = account.wielded === item.id ? null : item.id;
  await user.updateById(userId, { wielded });
};
