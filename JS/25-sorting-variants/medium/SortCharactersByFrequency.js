// Time = O(n)   ,   Space = O(n)
/**
 * @param {string} s
 * @return {string}
 */
var frequencySort = function(s) {
    let buckets = Array.from({length: s.length + 1}, () => []);
    let map = new Map() , res = "";
    for(let i = 0; i < s.length; i++){
        if(map.has(s[i]))   map.set(s[i],map.get(s[i]) + 1);
        else    map.set(s[i],1);
    }
    for(const [key,value] of map)   buckets[value].push(key);
    for(let i = buckets.length - 1; i > 0; i--){
        while(buckets[i].length > 0){
            const c = buckets[i].pop();
            for(let j = 0; j < i; j++)  res += c;
        }
    }
    return res;
};
