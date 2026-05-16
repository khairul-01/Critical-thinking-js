
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }
    // O(1)
    append(value) {
        const newNode = new Node(value)
        // if it is empty
        if (this.head === null ) {
            this.head = newNode;
            this.tail = newNode;
        }
        // if not empty
        else {
            this.tail.next = newNode;
            this.tail = newNode;
        }
        this.length++;

        return this
}
    // O(1)
    prepend(value) {
        const newNode = new Node(value)
        // if it is empty
        if (this.head === null ) {
            this.head = newNode;
            this.tail = newNode;
        }
        // if not empty
        else {
            newNode.next = this.head;
            this.head = newNode;
        }
        this.length++;

        return this;
    }
    // B - O(1), W - O(n)
    insert(index, value) {
        if(index < 0 || index > this.length) {
            console.log('Provide index is out of bound');
            return undefined;
        } 

        if (index ===0) {
            return this.prepend(value);
        }

        if (index === this.length) {
            return this.append(value);
        }

        

        const leadingNode = this._traverseToIndex(index-1)
        const holdingNode = leadingNode.next

        const newNode = new Node(value);
        leadingNode.next = newNode;
        newNode.next = holdingNode;

        this.length++
        
     }

    //  B - O(1),  W - O(n)
    remove(index) {
        if(index === 0) {
            const removedItem = this.head.value;
            this.head = this.head.next;

            if(this.length === 1) {
                this.tail = null;
            }
            this.length--;
            return removedItem;
        }

        const leadingNode = this._traverseToIndex(index-1)
        const nodeToRemove = leadingNode.next;
        leadingNode.next = nodeToRemove.next;

        this.length--

        if(leadingNode.next === null) {
            this.tail = leadingNode;
        }

        return nodeToRemove.value ;
    }

    _traverseToIndex(index) {
        let count = 0;
        let currentNode = this.head;

        while(count !== index) {
            currentNode = currentNode.next;
            count++;
        }

        return currentNode
    }

    print() {
        const arr = [];
        let currentNode = this.head;
        while(currentNode !== null){
            arr.push(currentNode.value)
            currentNode = currentNode.next
        }
        console.log(arr.join(" -> "),'-> null', ' Length: ', this.length)
    }
}

const linkedList = new LinkedList()
linkedList.append("A")
linkedList.append("B")
linkedList.append("C")
linkedList.append("D")
linkedList.append("M")
linkedList.prepend("E")
linkedList.prepend("F")

linkedList.insert(2, "N");
linkedList.print();
linkedList.remove(0);
linkedList.print();

// const head = new Node(10);
// console.log(head.next)
// console.log(head.value)

// head.next = new Node(20);
// head.next.next = new Node(30);
// console.log(head)
// console.log(head.next)

// let temp = head;
// while(temp !== null){
//     console.log(temp.value);
//     temp = temp.next;
// }