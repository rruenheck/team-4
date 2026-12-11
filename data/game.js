export const STAGES = [
  // Change the names if needed
  { threshold: 0, id: "egg", sprite: "../assets/egg.png" },
  { threshold: 10, id: "halfhatched", sprite: "../assets/halfhatched.png" },
  { threshold: 30, id: "chicklet", sprite: "../assets/chicklet.png" },
  { threshold: 70, id: "halfgrown", sprite: "../assets/halfgrown.png" },
  { threshold: 150, id: "fullgrown", sprite: "../assets/fullgrown.png" },
];

export const ITEMS = {
  apple: { id: "Apple", price: 5, sprite: "../assets/apple.png" }, // Add more
};

export const getStage = (points) =>
  [...STAGES].reverse().find((stage) => points >= stage.threshold);

export const pointsToNextStage = (points) => {
  const nextStage = STAGES.find((stage) => stage.threshold > points);
  return nextStage ? nextStage.threshold - points : 0;
};
