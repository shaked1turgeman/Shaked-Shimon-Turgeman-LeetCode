// insert: Time O(L), Space O(L) for new nodes
// sum:    Time O(P), Space O(1)
/** 
 * Your MapSum object will be instantiated and called as such:
 * var obj = new MapSum()
 * obj.insert(key,val)
 * var param_2 = obj.sum(prefix)
 */
var MapSum = function() {
    this.map = new WordDictionary();
};

/** 
 * @param {string} key 
 * @param {number} val
 * @return {void}
 */
MapSum.prototype.insert = function(key, val) {
    let i = 0, curr = this.map, delta = 0;
    while(i < key.length){
        if(!curr.children.has(key[i])) curr.children.set(key[i],new WordDictionary());
        curr = curr.children.get(key[i]);
        i++;
    }
    delta = val - curr.val;
    curr.val = val;
    curr = this.map;
    i = 0;
    while (i < key.length) {
        curr = curr.children.get(key[i]);
        curr.sum += delta;
        i++;
    }
    curr.isEnd = true;
};

/** 
 * @param {string} prefix
 * @return {number}
 */
MapSum.prototype.sum = function(prefix) {
    let i = 0, curr = this.map;
    while (i < prefix.length) {
        if (!curr.children.has(prefix[i])) return 0;
        curr = curr.children.get(prefix[i]);
        i++;
    }
    return curr.sum;
};

var WordDictionary = function() {
    this.children = new Map();
    this.isEnd = false;
    this.val = 0;  
    this.sum = 0;
};
