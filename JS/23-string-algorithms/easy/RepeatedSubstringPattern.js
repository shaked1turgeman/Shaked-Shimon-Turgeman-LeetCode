// Time = O(n)   ,   Space = O(n)
/**
 * @param {string} s
 * @return {boolean}
 */
var repeatedSubstringPattern = function(s) {
    let lps = new Array(s.length).fill(0) , len = 0;
    for(let i = 1; i < s.length; i++){
        if(s[i] === s[len])     {len++; lps[i] = len;}
        else{
            while(len !== 0){
                len = lps[len - 1];
                if(s[i] === s[len]) {len++; lps[i] = len; break;}
            }
            if(len === 0)   lps[i] = 0;
        }
    }
    let patternLength = s.length - lps[s.length - 1];
    return lps[s.length - 1] > 0 && s.length % patternLength === 0;
};
