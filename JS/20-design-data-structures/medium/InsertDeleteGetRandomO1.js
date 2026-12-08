// insert: O(1) average
// remove: O(1) average
// getRandom: O(1)
// Space: O(n)
/** 
 * Your RandomizedSet object will be instantiated and called as such:
 * var obj = new RandomizedSet()
 * var param_1 = obj.insert(val)
 * var param_2 = obj.remove(val)
 * var param_3 = obj.getRandom()
 */
var RandomizedSet = function() {
    this.map = new Map();
    this.arr = [];
};

/** 
 * @param {number} val
 * @return {boolean}
 */
RandomizedSet.prototype.insert = function(val) {
    if(this.map.has(val))   return false;
    this.arr.push(val);
    this.map.set(val,this.arr.length - 1);
    return true;
};

/** 
 * @param {number} val
 * @return {boolean}
 */
RandomizedSet.prototype.remove = function(val) {
    if (!this.map.has(val)) return false;
    const i = this.map.get(val) , last = this.arr.length - 1;
    [this.arr[i], this.arr[last]] = [this.arr[last], this.arr[i]];
    this.map.set(this.arr[i], i);
    this.map.delete(val);
    this.arr.pop();
    return true;
};

/**
 * @return {number}
 */
RandomizedSet.prototype.getRandom = function() {
    const index = Math.floor(Math.random() * this.arr.length);
    return this.arr[index];
};
