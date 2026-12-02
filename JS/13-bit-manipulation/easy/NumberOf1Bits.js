// Time: O(32) = O(1)   ,   Space: O(1)
/**
 * @param {number} n
 * @return {number}
 */
var hammingWeight = function(n) {
    let res = 0;
    while(n!==0) {n = n & (n - 1);   res++;}
    return res;
};
