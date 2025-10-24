
class Node {
    constructor(value){
        this.value = value;
        this.nextNode = null;
    };
};

class LinkedList {
    constructor(){
        this.head = null;
        this.length = 0;
    };

    append(value){

        const newNode = new Node(value);

        if (this.head == null){
            this.head = newNode;
            this.length++;
        }
        else {
            let current = this.head;

            while (current.nextNode != null) {
                current = current.nextNode;
            };
            this.length++;
            return current.nextNode = newNode;
        };
    };

    prepend(value){

        const newNode = new Node(value);
        newNode.nextNode = this.head;
        this.length++;
        return this.head = newNode;
    };
    
    size(){
        return this.length;
    };

    tail(){
        let current = this.head;

        while (current.nextNode != null) {
            current = current.nextNode;
        };

        return current;
    };

    at(index) {

        let nodeNumber = 1;
        let current = this.head;
        
        while (nodeNumber != index) {
            current = current.nextNode;
            nodeNumber++;
        };
        
        return current;
    };

    pop() {
        let current = this.head;
        let previous;

        while (current.nextNode != null) {
            previous = current;
            current = current.nextNode;
        };

        this.length--;
        return previous.nextNode = null;
        
    };

    contains(value) {
        let current = this.head;

        while (current.nextNode != null) {
            if (current.value == value) return true;
            current = current.nextNode;
        };
        
        if (current.value == value) 
            return true;
        else 
            return false;

    };

    find(value) {
        let current = this.head;
        let counter = 1;

        while (current.nextNode != null) {
            if (current.value == value) return counter;
            current = current.nextNode;
            counter++;
        };
        
        if (current.value == value) 
            return counter;
        else 
            return "Does not exist here!";

    };

    toString() {
        let current = this.head;
        let logString = `(${this.head.value}) -> `;

        while (current.nextNode != null) {
            current = current.nextNode;
            logString += `(${current.value}) -> `;
        };

        return console.log(logString + `${current.nextNode}`);
    };

    insertAt(value, index) {
        let nodeNumber = 1;
        let current = this.head;

        while (nodeNumber != index) {
            current = current.nextNode;
            nodeNumber++;
        };

        current.value = value;

        return this;

    };

    removeAt(index) {
        let nodeNumber = 1;
        let current = this.head;
        let previous;

        while (nodeNumber != index) {
            previous = current;
            current = current.nextNode;
            nodeNumber++;
        };

        this.length--;
        previous.nextNode = current.nextNode;

        return this;

    };

};

const link = new LinkedList();
link.append(1);
link.append(2);
link.prepend(4);
console.log(link);