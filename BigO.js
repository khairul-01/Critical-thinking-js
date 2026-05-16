// console.time('a')

// for (let i = 0; i < 1000; i++) {
//     console.log(i)
    
// }

// console.timeEnd('a')

const art = {name: 'course1'}
const lay = {name: 'course 2'}

const obj = {}
obj.next = {pn: 'web dev'}
obj[lay] = {gh: 'next level'}

// console.log(obj['[object Object]'])

const set = new Set();
set.add(232)
set.add('banana')
// console.log(set)

const cor = [['abd', 'def'], ['ghi', 'jkl']]
const map = new Map(cor);

// console.log(map)

const fruit = ['apple', 'capple', 'double', 'mable', 'Banana', 'Egg']

fruit.sort((a,b)=> a.localeCompare(b));

console.log(fruit);
