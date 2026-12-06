// Time: O(n log n + m log m)
// Space: O(1) auxiliary, excluding sorting implementation
/**
 * @param {number[]} g
 * @param {number[]} s
 * @return {number}
 */
var findContentChildren = function(g, s) {
    let i = 0 , j = 0 , res = 0;
    g.sort((a, b) => a - b);
    s.sort((a, b) => a - b);
    while(i < g.length && j < s.length){
        if(s[j] >= g[i])    {res++; i++; j++;}
        else {j++;}
    }
    return res;
};
