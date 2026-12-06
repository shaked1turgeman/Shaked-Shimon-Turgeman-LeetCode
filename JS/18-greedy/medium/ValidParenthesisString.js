// Time = O(n)   ,   Space = O(1)
/**
 * @param {string} s
 * @return {boolean}
 */
var checkValidString = function(s) {
    let high = 0 , low = 0;
    for(let i = 0; i < s.length; i++){
        if (s[i] === "(") {high++;  low++;} 
        else if (s[i] === "*") {high++;    low--;} 
        else {high--;   low--;}
        if (high < 0) return false;
        if (low < 0) low = 0;
    }
    return low === 0;
};
