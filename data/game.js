export const STAGES = [
  // Change the names if needed
  { threshold: 0, id: "egg", sprite: "../assets/egg.png" },
  { threshold: 10, id: "halfhatched", sprite: "../assets/halfhatched.png" },
  { threshold: 30, id: "chicklet", sprite: "../assets/chicklet.png" },
  { threshold: 70, id: "halfgrown", sprite: "../assets/halfgrown.png" },
  { threshold: 150, id: "fullgrown", sprite: "../assets/fullgrown.png" },
];

export const ITEMS = {
  bow: { id: "bow", name: "Bow", price: 10, sprite: "../assets/bow.png" },
  sunglasses: {
    id: "sunglasses",
    name: "Sunglasses",
    price: 15,
    sprite: "../assets/sunglasses.png",
  },
  sunhat: {
    id: "sunhat",
    name: "Sun Hat",
    price: 20,
    sprite: "../assets/sunhat.png",
  },
  tophat: {
    id: "tophat",
    name: "Top Hat",
    price: 30,
    sprite: "../assets/tophat.png",
  },
  crown: {
    id: "crown",
    name: "Crown",
    price: 50,
    sprite: "../assets/crown.png",
  },
};

export const getStage = (points) =>
  [...STAGES].reverse().find((stage) => points >= stage.threshold);

export const pointsToNextStage = (points) => {
  const nextStage = STAGES.find((stage) => stage.threshold > points);
  return nextStage ? nextStage.threshold - points : 0;
};
