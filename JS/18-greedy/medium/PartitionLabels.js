// Time = O(2*n) = O(n)   ,   Space = O(26) = O(1) — excluding output array
/**
 * @param {string} s
 * @return {number[]}
 */
var partitionLabels = function(s) {
    let res = [] , maxs = new Array(26).fill(-1);
    for(let i = 0; i < s.length; i++)   maxs[s.charCodeAt(i) - 97] = i;
    let max = 0 , start = 0;
    for(let i = 0; i < s.length; i++){
        max = Math.max(max , maxs[s.charCodeAt(i) - 97]);
        if(i === max)    {res.push(i - start + 1);  start = i + 1;}
    }
    return res;
};
