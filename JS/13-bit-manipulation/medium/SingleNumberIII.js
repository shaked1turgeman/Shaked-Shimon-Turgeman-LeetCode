// Time: O(n)   ,   Space: O(1)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var singleNumber = function(nums) {
    let xor1 = 0 , xor2 = 0;
    for (const num of nums) xor1 ^= num;
    const bit = xor1 & -xor1;
    for (const num of nums) if((num & bit) !== 0)   xor2 ^= num;
    return [xor1^xor2,xor2];
};
