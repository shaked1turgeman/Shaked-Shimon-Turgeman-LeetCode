class Node {
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.next = null;
        this.prev = null;
    }
}

/**
 * @param {number} capacity
 */
var LRUCache = function(capacity) {
    this.capacity = capacity;
    this.map = new Map();
    this.head = new Node(null, null);
    this.tail = new Node(null, null);
    this.head.next = this.tail;
    this.tail.prev = this.head;
};

/** 
 * @param {number} key
 * @return {number}
 */
LRUCache.prototype.get = function(key) {
    if(this.map.has(key)){
        let node = this.map.get(key);
        this.removeNode(node);
        this.addToTail(node);
        return node.value;
    }
    else return -1;
};

/** 
 * @param {number} key 
 * @param {number} value
 * @return {void}
 */
LRUCache.prototype.put = function(key, value) {
    if(!this.map.has(key)){
        this.map.set(key,new Node(key, value));
        this.addToTail(this.map.get(key));
        if(this.map.size > this.capacity)  
            this.map.delete(this.removeNode(this.head.next));
    }
    else {
        let node = this.map.get(key);
        this.removeNode(node);
        node.value = value;
        this.addToTail(node);
    }
};

/** 
 * @param {Node} node
 * @return {number}
 */
LRUCache.prototype.removeNode = function(node) {
    let k = node.key;
    node.prev.next = node.next;
    node.next.prev = node.prev;
    return k;
};

/** 
 * @param {Node} node
 * @return {void}
 */
LRUCache.prototype.addToTail = function(node) {
    node.next = this.tail;
    node.prev = this.tail.prev;
    this.tail.prev.next = node;
    this.tail.prev = node;
};
/** 
 * Your LRUCache object will be instantiated and called as such:
 * var obj = new LRUCache(capacity)
 * var param_1 = obj.get(key)
 * obj.put(key,value)
 */
