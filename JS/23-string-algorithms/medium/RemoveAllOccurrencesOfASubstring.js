// Time = O(n + m)   ,   Space = O(n + m)
/**
 * @param {string} s
 * @param {string} part
 * @return {string}
 */
var removeOccurrences = function(s, part) {
    let lps = new Array(part.length).fill(0) , j = 0 , len = 0 , stack = [];
    for(let h = 1; h < part.length; h++){
        if(part[h] === part[len])     {len++; lps[h] = len;}
        else{
            while(len !== 0){
                len = lps[len - 1];
                if(part[h] === part[len]) {len++; lps[h] = len; break;}
            }
            if(len === 0)   lps[h] = 0;
        }
    }
    for(let i = 0; i < s.length; i++){
        if(s[i] === part[j])   j++;
        else{
            while(j > 0 && s[i] !== part[j])    j = lps[j - 1];
            if(s[i] === part[j]) j++;
        }
        stack.push([s[i],j]);
        if(j === part.length){
            while(j > 0)    {stack.pop();   j--;}
            if(stack.length === 0)  j = 0;
            else j = stack[stack.length - 1][1];
        }
    }
    let res = "";
    for(const c of stack) res += c[0];
    return res;
};
