const fs = require("fs");

// Decode a string value from a given base to decimal
function decode(value, base) {
  return parseInt(value, base);
}

// Lagrange Interpolation to find P(0)
function lagrangeInterpolation(points) {
  let secret = 0;

  for (let i = 0; i < points.length; i++) {
    let xi = points[i][0];
    let yi = points[i][1];
    let term = yi;

    for (let j = 0; j < points.length; j++) {
      if (i !== j) {
        let xj = points[j][0];
        term *= (0 - xj) / (xi - xj);
      }
    }

    secret += term;
  }

  return Math.round(secret);
}

// Read JSON file
const data = JSON.parse(fs.readFileSync("task.json", "utf8"));

const n = data.keys.n;
const k = data.keys.k;

let points = [];

for (let key in data) {
  if (key === "keys") continue;

  const x = parseInt(key);
  const base = parseInt(data[key].base);
  const encodedY = data[key].value;
  const y = decode(encodedY, base);

  points.push([x, y]);

  if (points.length === k) break;
}

const secret = lagrangeInterpolation(points);

console.log("Secret (P(0)) =", secret);
