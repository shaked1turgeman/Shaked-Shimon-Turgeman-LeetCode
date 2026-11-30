/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var permute = function(nums) {
    let res = [];
    const visited = new Array(nums.length).fill(false);
    var backtrack = function(current){
        if (current.length === nums.length)      {res.push([...current]);     return;}
        for(let i = 0 ; i < nums.length; i++){
            if(!visited[i]){
                visited[i] = true;
                current.push(nums[i]);
                backtrack(current);
                current.pop();
                visited[i] = false;
            }
        }   
    }
    backtrack([]);
    return res;
};
