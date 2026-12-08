// Time of all operations = O(1)   ,   Space = O(k)
/** 
 * Your MyCircularQueue object will be instantiated and called as such:
 * var obj = new MyCircularQueue(k)
 * var param_1 = obj.enQueue(value)
 * var param_2 = obj.deQueue()
 * var param_3 = obj.Front()
 * var param_4 = obj.Rear()
 * var param_5 = obj.isEmpty()
 * var param_6 = obj.isFull()
 */
/**
 * @param {number} k
 */
var MyCircularQueue = function(k) {
    this.arr = new Array(k);
    this.front = 0;
    this.count = 0;
    this.capacity = k;
};

/** 
 * @param {number} value
 * @return {boolean}
 */
MyCircularQueue.prototype.enQueue = function(value) {
    if(this.isFull())    return false;
    const index = (this.front + this.count) % this.capacity;
    this.arr[index] = value;
    this.count++;
    return true;
};

/**
 * @return {boolean}
 */
MyCircularQueue.prototype.deQueue = function() {
    if(this.isEmpty())   return false;
    this.count--;
    this.front = (this.front + 1) % this.capacity;
    return true;
};

/**
 * @return {number}
 */
MyCircularQueue.prototype.Front = function() {
    if (this.isEmpty()) return -1;
    return this.arr[this.front];
};

/**
 * @return {number}
 */
MyCircularQueue.prototype.Rear = function() {
    if(this.isEmpty())  return -1;
    return this.arr[(this.front + this.count - 1) % this.capacity];
};

/**
 * @return {boolean}
 */
MyCircularQueue.prototype.isEmpty = function() {return this.count === 0;};

/**
 * @return {boolean}
 */
MyCircularQueue.prototype.isFull = function() {return this.count === this.capacity;};
