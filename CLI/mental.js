let currentQ;
const commands = {
    help (args) {
        return `<pre> 
        random [d#] [d#]...: returns a random number like a dx die.
        </pre>`
    },
    q(args) {
        const roll1 = Math.floor(Math.random() * Math.floor(100)) + 1;
        const roll2 = Math.floor(Math.random() * Math.floor(100)) + 1;
        currentQ = roll1 * roll2;
        return `${roll1} x ${roll2}`;
    },
    a(args) {
        if(Number(args[0]) == currentQ) {
            return `Correct`;       
        } else {
            return `Incorrect`;
        }
    }
};
