// Time = O(n)   ,   Space = O(1)
/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canJump = function(nums) {
    let max = nums[0];
    for(let i = 0; i < nums.length; i++){
        if(i > max) return false;
        else max = Math.max(i + nums[i] , max);
    }
    return max >= nums.length - 1;
};
