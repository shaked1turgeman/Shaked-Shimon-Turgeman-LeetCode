/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var subsets = function(nums) {
    let res = [];
    var backtrack = function(start, current){
        if (start === nums.length)      {res.push([...current]);     return;}
        current.push(nums[start]);
        backtrack(start + 1, current);
        current.pop();
        backtrack(start + 1, current);
    }
    backtrack(0, []);
    return res;
};
