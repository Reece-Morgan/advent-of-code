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

export const rearrangeProgramString = (input: string): string => {
  const pattern = "roygbv";
  let rearrangedString = "";

  const optionsArray = [];

  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    const index = pattern.indexOf(char) == 0 ? 6 : pattern.indexOf(char);

    optionsArray.push({ char, index });

    optionsArray.sort((a, b) => b.index - a.index);
  }

  for (let i = 0; i < optionsArray.length; i++) {
    rearrangedString += optionsArray[i].char;
  }

  return rearrangedString;
};
