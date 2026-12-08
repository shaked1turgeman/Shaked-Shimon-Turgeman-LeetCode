// Time: O(n * log(n))   ,   Space: O(log(n))  // Recursion stack
/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    return divideAndConquer(nums,0,nums.length);
};

var divideAndConquer = function(nums, i, j) {
    if (j - i === 1) return nums[i];
    const mid = Math.floor((i + j) / 2);
    const n1 = divideAndConquer(nums, i, mid);
    const n2 = divideAndConquer(nums, mid, j);
    if(n1 === n2)   return n1;
    else{
        let i1 = 0 , i2 = 0;
        for(let h = i; h < j; h++){
            if(nums[h] === n1)  i1++;
            else if(nums[h] === n2) i2++;
        }
        return i1 > i2 ? n1 : n2;
    }
};
