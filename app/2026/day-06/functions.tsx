// Reads the manual into a map of light ID -> IDs of the lights it's wired to.
// Wires go both ways, so each one is added to both lights.
const buildConnections = (input: string): Map<number, Set<number>> => {
  const connections = new Map<number, Set<number>>();

  const connect = (a: number, b: number) => {
    if (!connections.has(a)) connections.set(a, new Set());
    if (!connections.has(b)) connections.set(b, new Set());
    connections.get(a)?.add(b);
    connections.get(b)?.add(a);
  };

  const lines = input
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "");

  for (const line of lines) {
    const [light, others] = line.split("-");
    const id = Number(light);

    if (!connections.has(id)) connections.set(id, new Set());

    for (const other of (others ?? "").split(",")) {
      if (other.trim() !== "") connect(id, Number(other));
    }
  }

  return connections;
};

// Counts how many wires you have to follow to get from `start` to every light.
const stepsFrom = (
  start: number,
  connections: Map<number, Set<number>>
): Map<number, number> => {
  const steps = new Map<number, number>([[start, 0]]);
  const queue = [start];

  // Lights are visited in order of distance, so the first time
  // we reach a light is always by the shortest route.
  for (let i = 0; i < queue.length; i++) {
    const light = queue[i];
    for (const next of connections.get(light) ?? []) {
      if (!steps.has(next)) {
        steps.set(next, (steps.get(light) ?? 0) + 1);
        queue.push(next);
      }
    }
  }

  return steps;
};

export const findMiddleLight = (input: string): number => {
  const connections = buildConnections(input);

  // In a square grid, only the 4 corner lights have exactly 2 wires.
  const corners = [...connections.keys()].filter(
    (id) => connections.get(id)?.size === 2
  );

  const stepsFromCorners = corners.map((corner) =>
    stepsFrom(corner, connections)
  );

  // The middle light is the only one the same number of steps from every
  // corner (half the grid's width in each direction).
  for (const id of connections.keys()) {
    const distances = stepsFromCorners.map((steps) => steps.get(id));
    if (distances.every((distance) => distance === distances[0])) {
      return id;
    }
  }

  return -1;
};
