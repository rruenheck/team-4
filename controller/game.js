import * as game from "../service/game.js";

export const showGame = async (req, res, next) => {
  try {
    const data = await game.getGame(req.session.userId);

    res.render("game", {
      title: "My Pet",
      ...data,
    });
  } catch (err) {
    next(err);
  }
};

export const clickPet = async (req, res, next) => {
  try {
    const data = await game.clickPet(req.session.userId);

    res.json(data);
  } catch (err) {
    next(err);
  }
};