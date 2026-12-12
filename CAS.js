let scope = {
    x: math.complex(0, 1)
};
let scopex = {
    y: 0,
    x: math.complex(0, 1)
}
let scopey = {
    y: math.complex(0, 1),
    x: 0
}
const commands = {
    evaluate(args) {
        let string = args.join(" ");
        let leftHand = string.split("=")[0];
        let rightHand = string.split("=")[1];
        let resultleft = math.evaluate(leftHand, scope);
        let resultright = math.evaluate(rightHand, scope);
        let result = math.evaluate(`(${leftHand}) - (${rightHand})`,scope);
        return -(result.re)/(result.im);

        return(math.format(result));
    },
    xint(args) {
        let string = args.join(" ");
        let leftHand = string.split("=")[0];
        let rightHand = string.split("=")[1];
        let resultleft = math.evaluate(leftHand, scopex);
        let resultright = math.evaluate(rightHand, scopex);
        let result = math.evaluate(`(${leftHand}) - (${rightHand})`,scopex);
        return -(result.re)/(result.im);
    },
    yint(args) {
        let string = args.join(" ");
        let leftHand = string.split("=")[0];
        let rightHand = string.split("=")[1];
        let resultleft = math.evaluate(leftHand, scopey);
        let resultright = math.evaluate(rightHand, scopey);
        let result = math.evaluate(`(${leftHand}) - (${rightHand})`,scopey);
        return -(result.re)/(result.im);
    }
}