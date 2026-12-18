let currentQ = null;

const commands = {
  help(args) {
    return `<pre>
Available Commands:
q: generates a random 2-digit multiplication problem
a [number]: checks your answer to the current question
clear: clears the console
    </pre>`;
  },
  clear() {
    output.innerHTML = "";
    return null;
  },
  q(args) {
    const roll1 = Math.floor(Math.random() * 100) + 1;
    const roll2 = Math.floor(Math.random() * 100) + 1;
    currentQ = roll1 * roll2;
    return `${roll1} x ${roll2}`;
  },
  a(args) {
    if (currentQ === null) {
      return "Type 'q' first to generate a question.";
    }
    if (!args[0] || isNaN(Number(args[0]))) {
      return "Usage: a [number]";
    }
    if (Number(args[0]) === currentQ) {
      const ans = currentQ;
      currentQ = null;
      return `Correct! (${ans})`;
    } else {
      return `Incorrect. Try again!`;
    }
  }
};
