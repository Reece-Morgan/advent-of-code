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

export const countRotatedSquares = (input: string): number => {
  let total = 0;

  const grid = input
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "");

  const isCorner = (row: number, col: number): boolean =>
    grid[row]?.[col] === "#";

  const corners: { row: number; col: number }[] = [];
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (grid[row][col] === "#") corners.push({ row, col });
    }
  }

  // Treat every pair of '#' as one side of a square. Turning that side 90°
  // gives the offset to the other two corners - check both sides of the line.
  for (let i = 0; i < corners.length; i++) {
    for (let j = i + 1; j < corners.length; j++) {
      const a = corners[i];
      const b = corners[j];
      const rowStep = b.row - a.row;
      const colStep = b.col - a.col;

      for (const sign of [1, -1]) {
        const rowOffset = -colStep * sign;
        const colOffset = rowStep * sign;

        if (
          isCorner(a.row + rowOffset, a.col + colOffset) &&
          isCorner(b.row + rowOffset, b.col + colOffset)
        ) {
          total++;
        }
      }
    }
  }

  // Each square has 4 sides, and each side finds it once.
  return total / 4;
};
