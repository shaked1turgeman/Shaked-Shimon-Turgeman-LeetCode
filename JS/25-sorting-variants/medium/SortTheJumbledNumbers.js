// Time = O(n * 9 + n * log(n)) = O(n * log(n))   ,   Space = O(n)
/**
 * @param {number[]} mapping
 * @param {number[]} nums
 * @return {number[]}
 */
var sortJumbled = function(mapping, nums) {
    let pairs = [] , res = [];
    for(let i = 0; i < nums.length; i++){
        let exp = 1 , mapped = 0 , pair = [];
        pair.push(nums[i]);
        while(exp <= nums[i]){
            let digit = Math.floor(nums[i] / exp) % 10;
            mapped += mapping[digit] * exp;
            exp *= 10;
        }
        if(nums[i] === 0)   pair.push(mapping[0]);
        else pair.push(mapped);
        pairs.push(pair);
    }
    pairs.sort((a, b) => a[1] - b[1]);
    for(let j = 0; j < pairs.length; j++)   res.push(pairs[j][0]);
    return res;
};
