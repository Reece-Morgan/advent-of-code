export const calculateTravelDistance = (input: string): number => {
  let distanceTravelled = 0;
  const pattern = "roygbv";

  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    const index = pattern.indexOf(char);
    const prevChar = input[i - 1];
    const prevIndex = prevChar != undefined ? pattern.indexOf(prevChar) : 0;

    if (index > prevIndex) {
      distanceTravelled += index - prevIndex;
    } else if (index < prevIndex) {
      distanceTravelled += pattern.length - (prevIndex - index);
    } else {
      distanceTravelled += pattern.length;
    }
  }

  return distanceTravelled;
};
