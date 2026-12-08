// Time set = O(1) amortized   ,   Time get = O(log n)   ,   Space: O(N)
/** 
 * Your TimeMap object will be instantiated and called as such:
 * var obj = new TimeMap()
 * obj.set(key,value,timestamp)
 * var param_2 = obj.get(key,timestamp)
 */
var TimeMap = function() {this.map = new Map();};

/** 
 * @param {string} key 
 * @param {string} value 
 * @param {number} timestamp
 * @return {void}
 */
TimeMap.prototype.set = function(key, value, timestamp) {
    if(!this.map.has(key))  this.map.set(key, [[timestamp, value]]);
    else    this.map.get(key).push([timestamp, value]);
};

/** 
 * @param {string} key 
 * @param {number} timestamp
 * @return {string}
 */
TimeMap.prototype.get = function(key, timestamp) {
    let res = "";
    if (!this.map.has(key)) return res;
    const arr = this.map.get(key);
    let left = 0, right = arr.length - 1;
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid][0] <= timestamp) {
            res = arr[mid][1];
            left = mid + 1;
        }
        else   right = mid - 1;
    }
    return res;
};
