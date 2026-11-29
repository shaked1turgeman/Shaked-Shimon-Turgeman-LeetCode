// Time: O(n log k)   ,   Space: O(k)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findKthLargest = function(nums, k) {
    const heap = new MinPriorityQueue();
    for(let x of nums){
        if(heap.size()<k) heap.enqueue(x);
        else if (heap.front() < x)  {heap.dequeue(); heap.enqueue(x);}
    }
    return heap.front();
};
