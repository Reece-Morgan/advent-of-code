type Button = (value: bigint) => bigint;

const ZERO = BigInt(0);

// Turns the text inside a button's brackets (e.g. "9", "*9", "1->9", "oct")
// into a function that takes the displayed value and returns the new one.
const parseButton = (label: string): Button => {
  if (label === "oct") {
    // The octal digits are read back as if they were a normal number.
    return (value) => BigInt(value.toString(8));
  }

  if (label === "bksp") {
    return (value) => {
      const digits = value.toString();
      return digits.length === 1 ? ZERO : BigInt(digits.slice(0, -1));
    };
  }

  if (label.startsWith("*")) {
    const amount = BigInt(label.slice(1));
    return (value) => value * amount;
  }

  if (label.startsWith("/")) {
    // BigInt division already rounds down for positive numbers.
    const amount = BigInt(label.slice(1));
    return (value) => value / amount;
  }

  if (label.includes("->")) {
    const [from, to] = label.split("->");
    // BigInt() drops any leading zeros the replacement creates, e.g. 101 with
    // [1->0] becomes "000", which is just 0.
    return (value) => BigInt(value.toString().split(from).join(to));
  }

  // Otherwise it's a plain number to append.
  return (value) => (value === ZERO ? BigInt(label) : BigInt(value.toString() + label));
};

export const sumReachableNumbers = (input: string, maxPresses = 3): string => {
  // Pull out the text between each pair of square brackets.
  const buttons = [...input.matchAll(/\[([^\]]+)\]/g)].map((match) =>
    parseButton(match[1].trim())
  );

  // Every number seen so far, starting with the 0 on the screen.
  const reached = new Set<bigint>([ZERO]);
  // The numbers reached on the latest press - only these need pressing from.
  let current = new Set<bigint>([ZERO]);

  for (let press = 0; press < maxPresses; press++) {
    const next = new Set<bigint>();

    for (const value of current) {
      for (const button of buttons) {
        const result = button(value);
        next.add(result);
        reached.add(result);
      }
    }

    current = next;
  }

  let total = ZERO;
  for (const value of reached) {
    total += value;
  }

  // Returned as a string so a huge answer displays exactly on the page.
  return total.toString();
};

export const sumAllReachableNumbers = (input: string): number => {
  // The screen shows at most four digits, so 9999 is the biggest value.
  const MAX_VALUE = BigInt(9999);

  const buttons = [...input.matchAll(/\[([^\]]+)\]/g)].map((match) =>
    parseButton(match[1].trim())
  );

  // There are only 10,000 possible screen values, so keep pressing buttons
  // from every newly reached number until no button gives anything new.
  const reached = new Set<bigint>([ZERO]);
  const toVisit: bigint[] = [ZERO];

  while (toVisit.length > 0) {
    const value = toVisit.pop() as bigint;

    for (const button of buttons) {
      const result = button(value);

      // A press that would go past four digits does nothing, so it can't lead anywhere new.
      if (result > MAX_VALUE || reached.has(result)) continue;

      reached.add(result);
      toVisit.push(result);
    }
  }

  // At most 10,000 values of up to 9999, so the total fits in a normal number.
  let total = 0;
  for (const value of reached) {
    total += Number(value);
  }

  return total;
};
