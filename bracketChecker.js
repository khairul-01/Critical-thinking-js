import Stack from "./stack.js";


const bracketCheckout = (stringItem) => {
    const stack = new Stack();

    const bracketMap = {
        ")" : "(",
        "}" : "{",
        "]" : "["
    }

    for (let index = 0; index < stringItem.length; index++) {
        const char = stringItem[index];
        
        if(char==="(" || char==="{" || char==="["){
            stack.push(char)
        }
        else if(char===")" || char==="}" || char==="]") {
            if(stack.isEmpty()){
                return false
            }
            const got = stack.pop();
            console.log("get: ", got, " Expected: ", bracketMap[char])
            if(got !== bracketMap[char]){
                return false
            }
        }
    }
    // stack.print();
    return stack.isEmpty()
}

console.log(bracketCheckout("({[])}"));