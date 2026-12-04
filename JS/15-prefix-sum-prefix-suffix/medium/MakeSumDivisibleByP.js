// Time = O(n)   , Space = O(min(n, p))
/**
 * @param {number[]} nums
 * @param {number} p
 * @return {number}
 */
var minSubarray = function(nums, p) {
    const map = new Map();
    map.set(0, -1);
    let total = 0 , sum = 0 , min = nums.length;
    for(const x of nums)    total += x;
    const mod = total % p;
    if(mod === 0)   return 0;
    for(let i = 0; i < nums.length; i++){
        sum += nums[i];
        const x = sum % p , target = ((x - mod) % p + p) % p;
        if(map.has(target))   min = Math.min(min,i-map.get(target));
        map.set(x,i);
    }
    return min === nums.length ? -1 : min;
};
