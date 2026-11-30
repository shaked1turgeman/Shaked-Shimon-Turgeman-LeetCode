/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum = function(candidates, target) {
    let res = [];
    var backtrack = function (start, remaining, current){
        if (remaining === 0)    {res.push([...current]);     return;}
        if (remaining < 0 || start === candidates.length) return;
        current.push(candidates[start]);
        backtrack(start, remaining - candidates[start], current);
        current.pop();
        backtrack(start+1, remaining, current);
    }
    backtrack(0, target, []);
    return res;
};
