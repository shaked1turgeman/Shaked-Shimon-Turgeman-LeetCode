// Constructor Time: O(n log k)
// add() Time: O(log k)
// Auxiliary Space: O(k)
/**
 * @param {number} k
 * @param {number[]} nums
 */
var KthLargest = function(k, nums) {
    this.k = k;
    this.heap = new MinPriorityQueue();
    for(let x of nums){
        if(this.heap.size()<this.k) this.heap.enqueue(x);
        else if (this.heap.front() < x)  {this.heap.dequeue(); this.heap.enqueue(x);}
    }
};

/** 
 * @param {number} val
 * @return {number}
 */
KthLargest.prototype.add = function(val) {
    if(this.heap.size()<this.k) this.heap.enqueue(val);
    else if (this.heap.front() < val)  {this.heap.dequeue(); this.heap.enqueue(val);}
    return this.heap.front();
};

/** 
 * Your KthLargest object will be instantiated and called as such:
 * var obj = new KthLargest(k, nums)
 * var param_1 = obj.add(val)
 */
