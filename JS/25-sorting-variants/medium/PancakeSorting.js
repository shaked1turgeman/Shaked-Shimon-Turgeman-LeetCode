// Time = O(n**2)   ,   Space = O(1)
/**
 * @param {number[]} arr
 * @return {number[]}
 */
var pancakeSort = function(arr) {
    let x = 0 , res = [];
    for(let i = arr.length - 1; i > 0; i--){
        for(let j = i; j >= 0; j--)     if (arr[j] === i + 1)  {x = j;  break;}
        if(x !== i){
            if(x !== 0)     {flip(arr, x + 1);   res.push(x + 1);}
            flip(arr, i + 1);
            res.push(i + 1);
        }
    }
    return res;
};

// Time = O(k)   ,   Space = O(1)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {void}
 */
function flip(nums,k){
    let i = 0;
    while(i < k - i - 1)    {[nums[i],nums[k-i-1]] = [nums[k-i-1],nums[i]];  i++;}
}
