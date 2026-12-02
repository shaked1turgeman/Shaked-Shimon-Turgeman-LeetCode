// Time: O(32 * n) = O(n)   ,   Space: O(1)
/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNumber = function(nums) {
    let res = 0;
    for(let i = 0; i<32; i++){
        let count = 0;
        for(let num of nums)    count += (num >>> i) & 1;
        count %= 3;
        if (count === 1) res |= (1 << i);
    }
    return res;
};
