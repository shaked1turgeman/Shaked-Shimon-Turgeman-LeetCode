// Time = O(n + m)   ,   Space = O(n)
/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]}
 */
var relativeSortArray = function(arr1, arr2) {
    let count = new Array(1001).fill(0) , res = [];
    for(let i = 0; i < arr1.length; i++)    count[arr1[i]]++;
    for(let j = 0; j < arr2.length; j++){
        while(count[arr2[j]] !== 0)  {res.push(arr2[j]);  count[arr2[j]]--;}
    }
    for(let h = 0; h < count.length; h++)   
        while(count[h] !== 0)  {res.push(h);  count[h]--;}
    return res;
};
