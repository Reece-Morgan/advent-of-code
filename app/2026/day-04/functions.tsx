export const calculateNumberOfInstructions = (input: string): number => {
  let total = 0;

  const lines = input
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "");

  for (const line of lines) {
    total += fewestInstructions(line);
  }

  return total;
};

export const calculateNumberOfInstructionsNoWhitespace = (input: string): number => {
  const barcode = input.replace(/\s/g, "");

  return fewestInstructions(barcode);
};

const fewestInstructions = (barcode: string): number => {
  for (let length = 1; length < barcode.length; length++) {
    const instructions: (string | undefined)[] = new Array(length);
    let fits = true;

    for (let i = 0; i < barcode.length && fits; i++) {
      const colour = barcode[i];

      if (colour === "?") continue;

      const slot = i % length;

      if (instructions[slot] === undefined) {
        instructions[slot] = colour;
      } else if (instructions[slot] !== colour) {
        fits = false;
      }
    }

    if (fits) return length;
  }

  return Math.max(barcode.length, 1);
};
