// Time: O(max(n , trust.length))   ,   Space: O(n)
/**
 * @param {number} n
 * @param {number[][]} trust
 * @return {number}
 */
var findJudge = function(n, trust) {
    let inDeg = new Array(n).fill(0) , outDeg = new Array(n).fill(0);
    for(let i = 0; i < trust.length; i++){
        inDeg[trust[i][1] - 1]++;
        outDeg[trust[i][0] - 1]++;
    }
    for(let i = 0; i < n; i++)  if(inDeg[i] === n - 1 && outDeg[i] === 0)   return i + 1;
    return -1;
};
