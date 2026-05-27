// Practice 02 — Annotate variables and functions
// Enunciado: ../practices/practice-02-anotar-variables.md

// TODO: annotate as string
let serverHost = "localhost";

// TODO: annotate as number with value 3
let maxRetries = 3;

// TODO: add parameter and return types
function buildConnectionUrl(host, port) {
  return `http://${host}:${port}`;
}

// TODO: add parameter and return types
// Returns true if port is between 1 and 65535 (inclusive)
function isValidPort(port) {
  return port >= 1 && port <= 65535;
}

const url = buildConnectionUrl(serverHost, 3000);
const portOk = isValidPort(3000);
const portBad = isValidPort(70000);

console.log("URL:", url);
console.log("Port 3000 valid:", portOk);
console.log("Port 70000 valid:", portBad);
console.log("Max retries:", maxRetries);
