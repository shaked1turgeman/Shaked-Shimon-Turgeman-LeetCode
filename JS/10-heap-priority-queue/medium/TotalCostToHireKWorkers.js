// Time: O((k + candidates) * log(candidates))   ,   Space: O(candidates)
/**
 * @param {number[]} costs
 * @param {number} k
 * @param {number} candidates
 * @return {number}
 */
var totalCost = function(costs, k, candidates) {
    const heap = new PriorityQueue((a, b) => {
    if (a[0] !== b[0]) return a[0] - b[0];
    return a[1] - b[1];
    });
    let l = 0 , r = costs.length - 1 , res = 0;
    for (let i = 0; i < candidates && l <= r; i++) 
        {heap.enqueue([costs[l], l]);    l++;}
    for (let i = 0; i < candidates && l <= r; i++) 
        {heap.enqueue([costs[r], r]);    r--;}
    while(k>0){
        const x = heap.dequeue();
        res+=x[0];
        k--;
        if (l <= r) {
            if(x[1]>r)  {heap.enqueue([costs[r], r]);    r--;}
            else   {heap.enqueue([costs[l], l]);    l++;}
        }
    }
    return res;
};
