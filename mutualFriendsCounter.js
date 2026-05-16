
const USER_COUNT = 50000;
let usersA = [];
let usersB = [];

const createUser = (id) => (
    {
        id: `user_${id}`,
        name: `User ${id}`
    }
);

for (let i =0; i<USER_COUNT; i++){
    usersA.push(createUser(i));
    usersB.push(createUser(25000 + i));
};

// console.log(usersA, usersB)


// const commonFriendsSlow = (usersA, usersB) => {
//     const startTime = performance.now();
    
//     const commonFr = []
//     // O(n^2)
//     // O(n)
//     usersA.forEach((usera) => {
//         // O(n)
//         usersB.forEach((userb) => {
//             if(usera.id === userb.id){
//                 commonFr.push(userb);
//             }
//         })
//     })
//     const endTime = performance.now();

//     return {
//         count: commonFr.length,
//         timeToFinish: endTime - startTime
//     }
    
// }
const commonFriendsSlow = (usersA, usersB) => {
    const startTime = performance.now();
    
    const commonFr = []
    // O(n)
    const idListA = new Set(usersA.map(user => user.id));
    // console.log(idListA);
    // O(n)
    // O(n)
    usersB.forEach(elementB => {
        // O(n)
        if(idListA.has(elementB.id)) {
            commonFr.push(elementB);
        }
    });
    const endTime = performance.now();

    return {
        count: commonFr.length,
        timeToFinish: endTime - startTime
    }
    
}

console.log(commonFriendsSlow(usersA, usersB))