// Time: O(n)   ,   Space: O(1)
/**
 * @param {number[]} gain
 * @return {number}
 */
var largestAltitude = function(gain) {
    let sum = 0 , max = 0;
    for(const x of gain){
        sum += x;
        if(max < sum)   max = sum;
    }
    return max;
};
