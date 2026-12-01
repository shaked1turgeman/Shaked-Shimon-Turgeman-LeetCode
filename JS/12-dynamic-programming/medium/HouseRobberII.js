// Time: O(n)   ,   Space: O(1)
/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function(nums) {
    if(nums.length === 1)   return nums[0];
    if (nums.length === 2) return Math.max(nums[0], nums[1]);
    let dp1 = Math.max(nums[0], nums[1]) , dp2 = nums[0];
    for(let i = 2; i < nums.length - 1; i++){
        const next = Math.max(dp1, nums[i] + dp2);
        dp2 = dp1;
        dp1 = next;
    }
    let opt1 = dp1;
    dp2 = nums[1];
    dp1 = Math.max(nums[1], nums[2]);
    for(let i = 3; i < nums.length; i++){
        const next = Math.max(dp1, nums[i] + dp2);
        dp2 = dp1;
        dp1 = next;
    }
    return Math.max(opt1,dp1);
};
