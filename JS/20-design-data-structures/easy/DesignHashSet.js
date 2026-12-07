/** 
 * Your MyHashSet object will be instantiated and called as such:
 * var obj = new MyHashSet()
 * obj.add(key)
 * obj.remove(key)
 * var param_3 = obj.contains(key)
 */
var MyHashSet = function() {
    this.table = Array.from({ length: 1009 }, () => []);
};

/** 
 * @param {number} key
 * @return {void}
 */
MyHashSet.prototype.add = function(key) {
    const index = key % 1009 , bucket = this.table[index];
    for(let i = 0; i < bucket.length; i++)  if(bucket[i] === key)   return;
    bucket.push(key);
};

/** 
 * @param {number} key
 * @return {void}
 */
MyHashSet.prototype.remove = function(key) {
    const index = key % 1009 , bucket = this.table[index];
    for(let i = 0; i < bucket.length; i++) 
        if (bucket[i] === key) 
            {bucket[i] = bucket[bucket.length - 1]; bucket.pop();   return;}
    return;
};

/** 
 * @param {number} key
 * @return {boolean}
 */
MyHashSet.prototype.contains = function(key) {
    const index = key % 1009 , bucket = this.table[index];
    for(let i = 0; i < bucket.length; i++)  if(bucket[i] === key)   return true;
    return false;
};
