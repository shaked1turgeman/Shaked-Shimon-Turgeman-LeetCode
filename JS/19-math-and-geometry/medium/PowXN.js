// Time = O(log(|n|))   ,   Space = O(1)
/**
 * @param {number} x
 * @param {number} n
 * @return {number}
 */
var myPow = function(x, n) {
    let result = 1 , base = x , exp = Math.abs(n);
    while(exp !== 0){
        if(exp % 2 === 0)   {base *= base;  exp = Math.floor(exp/2);}
        else    {result *= base;    exp--;}
    }
    return n < 0 ? 1 / result : result;
};
