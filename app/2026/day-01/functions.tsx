export const calculateTopThreeOccurences = (input: string): number => {
  let total = 0;

  const lines = input.split("\n");

  const counts = lines.reduce((accumulator, value) => {
    // Initialize entry if needed.
    if (!accumulator.has(value)) accumulator.set(value, 0);

    accumulator.set(value, (accumulator.get(value) ?? 0) + 1);
    return accumulator;
  }, new Map<string, number>());

  const countsArray = [...counts];

  countsArray.sort((a, b) => b[1] - a[1]);

  const valueOne = parseInt(countsArray[0][0]);
  const valueTwo = parseInt(countsArray[1][0]);
  const valueThree = parseInt(countsArray[2][0]);

  total = valueOne * valueTwo * valueThree

  return total;
}

export const calculateLeastThreeOccurences = (input: string): number => {
  let total = 0;

  const lines = input.split("\n");

  const counts = lines.reduce((accumulator, value) => {
    // Initialize entry if needed.
    if (!accumulator.has(value)) accumulator.set(value, 0);

    accumulator.set(value, (accumulator.get(value) ?? 0) + 1);
    return accumulator;
  }, new Map<string, number>());

  const countsArray = [...counts];

  countsArray.sort((a, b) => a[1] - b[1]);

  const valueOne = parseInt(countsArray[0][0]);
  const valueTwo = parseInt(countsArray[1][0]);
  const valueThree = parseInt(countsArray[2][0]);

  total = valueOne * valueTwo * valueThree

  return total;
}