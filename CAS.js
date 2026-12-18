let scope = {
  x: math.complex(0, 1)
};
let scopex = {
  y: 0,
  x: math.complex(0, 1)
};
let scopey = {
  y: math.complex(0, 1),
  x: 0
};

function solveLinear(string, evalScope, varName) {
  const parts = string.split("=");
  if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) {
    return "Please provide a valid equation (e.g., 2x + 4 = 10).";
  }
  const result = math.evaluate(`(${parts[0]}) - (${parts[1]})`, evalScope);
  const re = typeof result === "number" ? result : (result.re || 0);
  const im = typeof result === "number" ? 0 : (result.im || 0);

  if (im === 0) {
    return re === 0 ? `Infinite solutions for ${varName}` : `No solution for ${varName}`;
  }
  return -re / im;
}

const commands = {
  help() {
    return `<pre>
Available Commands:
evaluate [expr or eq]: evaluates an expression (2 + 2) or solves linear eq for x (2x + 3 = 7)
xint [equation]: finds the x-intercept of a linear equation (e.g., y = 2x - 4)
yint [equation]: finds the y-intercept of a linear equation (e.g., y = 2x - 4)
clear: clears the console
    </pre>`;
  },
  clear() {
    output.innerHTML = "";
    return null;
  },
  evaluate(args) {
    const string = args.join(" ");
    if (!string) return "Usage: evaluate [expression or equation]";
    try {
      if (string.includes("=")) {
        return solveLinear(string, scope, "x");
      }
      const result = math.evaluate(string);
      return math.format(result);
    } catch (err) {
      return `Error: ${err.message}`;
    }
  },
  xint(args) {
    const string = args.join(" ");
    if (!string) return "Usage: xint [equation] (e.g., y = 2x - 4)";
    try {
      return solveLinear(string, scopex, "x");
    } catch (err) {
      return `Error: ${err.message}`;
    }
  },
  yint(args) {
    const string = args.join(" ");
    if (!string) return "Usage: yint [equation] (e.g., y = 2x - 4)";
    try {
      return solveLinear(string, scopey, "y");
    } catch (err) {
      return `Error: ${err.message}`;
    }
  }
};
