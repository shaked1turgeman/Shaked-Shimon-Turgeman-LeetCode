// Time: O(n)   ,   Space: O(1) — excluding output array
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var productExceptSelf = function(nums) {
    const n = nums.length , res = new Array(n).fill(1)
    let pre = 1 , suf = 1 , i = 0 , j = n-1;
    while(i<n){
        res[i] *= pre;
        pre *= nums[i];
        res[j] *= suf;
        suf *= nums[j];
        i++;
        j--;
    }
    return res;
};
