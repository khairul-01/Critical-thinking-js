
class Node {
    constructor(value){
        this.value = value;
        this.next = null;
    } 
}

class QueueWithLink {
    constructor() {
        this.first = null;
        this.last = null;
        this.length = 0;
    }
    // O(1)
    peek() {
        return this.first ? this.first.value : undefined;
    }
    // O(1)
    enqueue(value) {
        const newNode = new Node(value);
        // if list is empty
        if(this.first === null){
            this.first = newNode;
            this.last = newNode;
        }
        // if not empty
        else {
            this.last.next = newNode;
            this.last = newNode; 
        }
        this.length++;
        return this;
    }
    // O(1)
    dequeue() {
        if(this.first === null){
            return undefined;
        }
        const nodeToRemove = this.first;
        if(this.first === this.last){
            this.last = null;
        }
        this.first = this.first.next;

        this.length--;

        return nodeToRemove.value
    }

    isEmpty() {
        return this.length === 0;
    }
    size() {
        return this.length;
    }
    // O(n)
    print(){
        const arr = [];
        let currentNode = this.first;
        
        while(currentNode !== null) {
            arr.push(currentNode.value)
            currentNode = currentNode.next;
        }

        console.log(arr.join(" -> "), '-> null', " Length: ", this.length)
    }
}

const queue = new QueueWithLink();

queue.enqueue(1)
queue.enqueue(2).enqueue(3).enqueue(4)
queue.print()
console.log(queue.peek())
queue.dequeue();
queue.print()
console.log(queue.peek());