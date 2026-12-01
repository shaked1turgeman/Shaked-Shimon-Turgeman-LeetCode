// Time: O(n^2)   ,   Space: O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var lengthOfLIS = function(nums) {
    const dp = new Array(nums.length).fill(1);
    for(let i = 0; i < nums.length; i++)
        for(let j = 0; j < i; j++) 
            if(nums[i]>nums[j]) dp[i] = Math.max(dp[i], dp[j] + 1);
    let max = dp[0];
    for(let i = 1; i < nums.length; i++) if(dp[i]>max) max = dp[i];
    return max;
};
