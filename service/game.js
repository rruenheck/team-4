import * as user from "../repository/user.js";
import { getAccount } from "./account.js";
import {
  getStage,
  pointsToNextStage,
} from "../data/game.js";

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