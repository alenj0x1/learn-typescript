// Practice 03 — Fix type errors
// Enunciado: ../practices/practice-03-corregir-errores.md

// BUG 1: missing parameter type
function formatUserName(name, suffix) {
  return `${name}${suffix}`;
}

// BUG 2: wrong type assignment
let activeUsers: number = "42";

// BUG 3: null not allowed without union type
let department: string = null;

// BUG 4: wrong return type
function getDefaultTimeout(): number {
  return "5000";
}

// BUG 5: implicit any on parameter (strict mode)
function logLevel(level) {
  console.log(`[${level}]`);
}

// --- Usage (do not remove) ---
const user = formatUserName("Alejandro", "@dev");
console.log("User:", user);

activeUsers = 42;
console.log("Active users:", activeUsers);

department = "Engineering";
console.log("Department:", department);

const timeout = getDefaultTimeout();
console.log("Timeout:", timeout);

logLevel("INFO");
