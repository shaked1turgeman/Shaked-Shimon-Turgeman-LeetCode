// Time: O(n)   ,   Space: O(1)
/**
 * @param {number} n
 * @return {number}
 */
var climbStairs = function(n) {
    if (n <= 2) return n;
    let dp1 = 1, dp2 = 2;
    for(let i = 3; i < n; i++){
        let next = dp1 + dp2;
        dp1 = dp2;
        dp2 = next;
    }
    return dp1 + dp2;
};
