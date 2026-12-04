// Time: O(n)   ,   Space: O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxLength = function(nums) {
    const map = new Map();
    map.set(0, -1);
    let sum = 0 , max = 0;
    for(let i = 0; i < nums.length; i++){
        sum += nums[i] === 1 ?  1 : -1;
        if(!map.has(sum)) map.set(sum,i);
        else max = Math.max(max , i - map.get(sum));
    }
    return max;
};
