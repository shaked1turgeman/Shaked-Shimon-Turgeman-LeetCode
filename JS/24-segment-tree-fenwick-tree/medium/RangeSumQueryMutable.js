/** 
 * Your NumArray object will be instantiated and called as such:
 * var obj = new NumArray(nums)
 * obj.update(index,val)
 * var param_2 = obj.sumRange(left,right)
 */
// Time = O(n)   ,   Space = O(n)
/**
 * @param {number[]} nums
 */
var NumArray = function(nums) {
    this.n = nums.length;
    this.tree = [...new Array(nums.length).fill(0), ...nums];
    for(let i = nums.length - 1; i > 0; i--){
        const leftChild  = 2 * i;
        const rightChild = 2 * i + 1;
        this.tree[i] = this.tree[leftChild] + this.tree[rightChild];
    }
};

// Time: O(log n)   ,   Space: O(1)
/** 
 * @param {number} index 
 * @param {number} val
 * @return {void}
 */
NumArray.prototype.update = function(index, val) {
    index += this.n;
    const delta = val -  this.tree[index];
    this.tree[index] = val;
    while(index > 1){
        index = Math.floor(index / 2);
        this.tree[index] += delta;
    }
};

// Time: O(log n)   ,   Space: O(1)
/** 
 * @param {number} left 
 * @param {number} right
 * @return {number}
 */
NumArray.prototype.sumRange = function(left, right) {
    left += this.n;
    right += this.n;
    let res = 0;
    while(left <= right){
        if(left % 2 === 1)  {res += this.tree[left]; left++;}
        if(right % 2 === 0)  {res += this.tree[right]; right--;}
        left = Math.floor(left / 2);
        right = Math.floor(right / 2);
    }
    return res;
};
