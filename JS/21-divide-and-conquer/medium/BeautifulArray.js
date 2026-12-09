// Time: O(n log n)
// Space: O(n) including output
// Recursion stack: O(log n)
/**
 * @param {number} n
 * @return {number[]}
 */
var beautifulArray = function(n) {
    if(n === 1) return [1];;
    let odd  = beautifulArray(Math.ceil(n / 2)), even = beautifulArray(Math.floor(n / 2));
    odd = odd.map(x => 2 * x - 1);
    even = even.map(x => 2 * x);
    return [...odd, ...even];
};
