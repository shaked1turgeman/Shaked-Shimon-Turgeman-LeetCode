// Time = O(n + m)   ,   Space = O(m)
/**
 * @param {string} a
 * @param {string} b
 * @return {number}
 */
var repeatedStringMatch = function(a, b) {
    let lps = new Array(b.length).fill(0) , i = 0 , j = 0 , len = 0;
    for(let h = 1; h < b.length; h++){
        if(b[h] === b[len])     {len++; lps[h] = len;}
        else{
            while(len !== 0){
                len = lps[len - 1];
                if(b[h] === b[len]) {len++; lps[h] = len; break;}
            }
            if(len === 0)   lps[h] = 0;
        }
    }
    while(i < b.length + a.length){
        if(j === b.length)  break;
        const index = i % a.length;
        if(a[index] === b[j])   {i++; j++;}
        else{
            if(j === 0) i++;
            else    j = lps[j - 1];
        }
    }
    return j === b.length ? Math.ceil(i / a.length) : -1;
};
