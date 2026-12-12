// Time = O(10 * n) = O(n)   ,   Space = O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumGap = function(nums) {
    if(nums.length < 2) return 0;
    nums = radixSort(nums);
    let max = 0;
    for(let i = 0; i < nums.length - 1; i++)   max = Math.max(max,nums[i + 1] - nums[i]);
    return max;
};

// Time = O(d * n)   ,   Space = O(n)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
function radixSort(nums){
    let exp = 1 , max = 0;
    for(let i = 0; i < nums.length; i++)    max = Math.max(max,nums[i]);
    while(exp <= max){
        nums = sortByDigit(nums, exp);
        exp *= 10;
    }
    return nums;
}


// Time = O(n)   ,   Space = O(n)
/**
 * @param {number[]} nums
 * @param {number} exp
 * @return {number[]}
 */
function sortByDigit(nums, exp){
    let buckets = Array.from({length: 10}, () => []) , res = [];
    for(let i = 0; i < nums.length; i++){
        let digit = Math.floor(nums[i] / exp) % 10;
        buckets[digit].push(nums[i]);
    }
    for(let i = 0; i < 10; i++){
        for(let j = 0; j < buckets[i].length; j++)  res.push(buckets[i][j]);
    }
    return res;
}
