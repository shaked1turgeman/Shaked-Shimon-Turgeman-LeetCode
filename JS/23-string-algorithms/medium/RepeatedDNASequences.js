// Time = O(n)   ,   Space = O(n)
/**
 * @param {string} s
 * @return {string[]}
 */
var findRepeatedDnaSequences = function(s) {
    if(s.length < 10) return [];
    let res = [] , hash = 0 , set = new Set() , resSet = new Set() , i = 0 , v = 0;
    const mask = (1 << 20) - 1;
    while(i < 10){
        if(s[i] === "A") v = 0;
        else if(s[i] === "C") v = 1;
        else if(s[i] === "G") v = 2;
        else v = 3;
        hash = (hash << 2) | v;
        i++;
    }
    set.add(hash);
    while(i < s.length){
        if(s[i] === "A") v = 0;
        else if(s[i] === "C") v = 1;
        else if(s[i] === "G") v = 2;
        else v = 3;
        hash = ((hash << 2) | v) & mask;
        if(set.has(hash) && !resSet.has(hash))   
            {res.push(s.substring(i - 9, i + 1));   resSet.add(hash);}
        else    {set.add(hash);}
        i++;
    }
    return res;
};
