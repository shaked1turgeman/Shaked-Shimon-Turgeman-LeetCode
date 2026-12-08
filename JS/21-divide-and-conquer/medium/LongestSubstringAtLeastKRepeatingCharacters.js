/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var longestSubstring = function(s, k) {
    return divideAndConquer(s,k);
};

var divideAndConquer = function(s, k) {
    if(s.length < k) return 0;
    const freq = new Array(26).fill(0);
    for (const ch of s)     freq[ch.charCodeAt(0) - 97]++;
    for(let i = 0; i < 26; i++){
        if(freq[i] > 0 && freq[i] < k){
            let max = 0;
            let start = 0;
            for(let j = 0; j < s.length; j++){
                if (s[j].charCodeAt(0) - 97 === i){
                    const part = s.slice(start, j);
                    start = j + 1;
                    max = Math.max(max,divideAndConquer(part, k));
                }
            }
            max = Math.max(max, divideAndConquer(s.slice(start), k));
            return max;
        }
    }
    return s.length;
};
