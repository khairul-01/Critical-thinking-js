
const twoSum = (intNum, intTarget) => {

    const numMap = new Map();

    for (let index = 0; index < intNum.length; index++) {
        const complement = intTarget - intNum[index];
        console.log("Current number: ", intNum[index], " Complement: ", complement)

        if(numMap.has(complement)){
            return [numMap.get(complement), index]
        }

        numMap.set(intNum[index], index)
        console.log(numMap)
    }
    return undefined
}

console.log(twoSum([2,11,7,15], 9))