// Time = O(32) = O(1)   ,   Space = O(1)
/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var minFlips = function(a, b, c) {
    let res = 0;
    for(let i = 0; i < 32; i++){
        const bitA = (a >>> i) & 1 , bitB = (b >>> i) & 1 , bitC = (c >>> i) & 1;
        if(bitC === 1 && bitA === 0 && bitB === 0)   res++;
        else if(bitC === 0) res += bitA + bitB;
    }
    return res;
};
