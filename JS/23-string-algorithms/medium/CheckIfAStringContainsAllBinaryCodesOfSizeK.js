// Time = O(n)   ,   Space = O(min(n, 2**k))
/**
 * @param {string} s
 * @param {number} k
 * @return {boolean}
 */
var hasAllCodes = function(s, k) {
    if(s.length - k + 1 < 2**k) return false;
    let set = new Set() , hash = 0 , i = 0;
    const mask = (1 << k) - 1;
    while(i < k){hash = (hash << 1) | Number(s[i]);   i++;}   
    set.add(hash);
    while(i < s.length){
        const v = Number(s[i]);
        hash = ((hash << 1) | v) & mask;
        set.add(hash);
        i++;
    }
    return set.size === 2**k ? true : false;
};
