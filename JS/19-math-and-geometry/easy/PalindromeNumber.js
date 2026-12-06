// Time: O(log10(x))
// Space: O(1)
/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function(x) {
    if(x < 0)   return false;
    let y = x , len = 0;
    while(y !== 0)  {y = Math.floor(y / 10); len++;}
    let pow = 10 ** (len - 1);
    y = x;
    while(y !== 0){
        const i = Math.floor(y / pow) , j = y % 10;
        if(i !== j) return false;
        y = Math.floor((y % pow) / 10);
        pow /= 100;
    }
    return true;
};
