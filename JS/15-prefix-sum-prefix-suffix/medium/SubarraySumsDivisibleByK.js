// Time = O(n)   ,   Space = O(min(n,k))
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraysDivByK = function(nums, k) {
    const map = new Map();
    let res = 0 , sum = 0;
    map.set(0, 1);
    for(const x of nums){
        sum += x;
        const remainder = ((sum % k) + k) % k;
        if(map.has(remainder))  
            {res += map.get(remainder); map.set(remainder, map.get(remainder) + 1);}
        else map.set(remainder,1);
    }
    return res;
};
