// Time: O(32) = O(1)   ,   Space: O(1)
/**
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
var rangeBitwiseAnd = function(left, right) {
    let c = 0;
    while(left !== right){
        right >>= 1;
        left >>= 1;
        c++;
    }
    return right << c;
};
