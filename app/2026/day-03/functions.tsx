export const countSquares = (input: string): number => {
  let total = 0;

  const grid = input
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "");

  const isCorner = (row: number, col: number): boolean =>
    grid[row]?.[col] === "#";

  // Treat every pair of '#' on the same row as the top edge of a square,
  // then check the two bottom corners the same distance further down.
  // Each square has exactly one top edge, so it is only counted once.
  for (let row = 0; row < grid.length; row++) {
    const cols: number[] = [];
    for (let col = 0; col < grid[row].length; col++) {
      if (grid[row][col] === "#") cols.push(col);
    }

    for (let i = 0; i < cols.length; i++) {
      for (let j = i + 1; j < cols.length; j++) {
        const left = cols[i];
        const right = cols[j];
        const size = right - left;

        if (isCorner(row + size, left) && isCorner(row + size, right)) {
          total++;
        }
      }
    }
  }

  return total;
};
