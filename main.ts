// Deterministic BotArena bidding strategy.
//
// How the bid is chosen: an order is only worth taking when a valid
// bid exists at all -- the size fits the capacity left and the price
// ceiling is above the cost of 3 points per capacity unit.  Then the
// bid starts one point above cost and shades up by a quarter of the
// surplus (ceiling minus cost), so orders with a generous ceiling
// still leave most of the surplus unspent while staying safely above
// cost; seat 2, which loses ties, shades one point less to win more
// ties outright.  The bid is finally clamped to the ceiling, so it
// is always a whole number above cost and not above the ceiling.
// Where no valid bid exists the strategy passes.  The answer depends
// only on the moment's own five numbers, so two runs on the same
// input write the same bytes.

const fs = require("node:fs");

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputName = fs.readdirSync(inputDir).find((name) => name.endsWith(".in"));
const id = inputName.slice(0, -3);
const text = fs.readFileSync(inputDir + "/" + inputName, "utf8");

const lines = text.split("\n");
const n = parseInt(lines[0], 10);
const answers = [];

for (let i = 1; i <= n; i++) {
  const parts = lines[i].split(" ");
  const order = Number(parts[0]);
  const size = Number(parts[1]);
  const ceiling = Number(parts[2]);
  const capacity = Number(parts[3]);
  const seat = Number(parts[4]);
  const cost = 3 * size;
  if (size > capacity || ceiling <= cost) {
    answers.push("pass");
  } else {
    let bid = cost + 1 + Math.floor((ceiling - cost) / 4);
    if (seat === 2 && bid > cost + 1) bid -= 1;
    // Late in the duel unused capacity is worthless, so bid the
    // minimum valid price to take the order rather than shade.
    if (order >= 26) bid = cost + 1;
    if (bid > ceiling) bid = ceiling;
    answers.push(String(bid));
  }
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputDir + "/" + id + ".out", answers.join("\n") + "\n");
