// Time: O((V + E) log V)
// Space: O(V + E)
/**
 * @param {number[][]} times
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var networkDelayTime = function(times, n, k) {
    let dij = new Array(n + 1).fill(Infinity) , heap = [];
    dij[k] = 0;
    const graph = Array.from({ length: n + 1 }, () => []);
    for (const [u, v, w] of times)     graph[u].push([v, w]);
    heapPush(heap, [0, k]);
    while(heap.length > 0){
        const [dis, node] = heapPop(heap);
        if(dis > dij[node])  continue;
        for (const [neighbor, weight] of graph[node]) {
            const newDist = dis + weight;
            if (newDist < dij[neighbor]) 
                {dij[neighbor] = newDist;    heapPush(heap, [newDist, neighbor]);}
        }
    }
    let max = 0;
    for (let i = 1; i <= n; i++) {
        if (dij[i] === Infinity) return -1;
        max = Math.max(max, dij[i]);
    }
    return max;
};

// Time: O(log n)
// Auxiliary Space: O(1)
var heapPop = function(arr) {
    if(arr.length === 1)    return arr.pop();
    const min = arr[0];
    [arr[0] , arr[arr.length - 1]] = [arr[arr.length - 1] , arr[0]];
    arr.pop();
    //Heapify Down
    let i = 0;
    while (true) {
        const lc = 2 * i + 1 , rc = 2 * i + 2;
        let smallest = i;
        if (lc < arr.length && arr[lc][0] < arr[smallest][0])   smallest = lc;
        if (rc < arr.length && arr[rc][0] < arr[smallest][0])   smallest = rc;
        if (smallest === i) break;
        [arr[i], arr[smallest]] = [arr[smallest], arr[i]];
        i = smallest;
    }
    return min;
};

// Time: O(log n)
// Auxiliary Space: O(1)
var heapPush = function(arr, x) {
    arr.push(x);
    //Heapify Up
    let i = arr.length - 1;
    while (i > 0) {
        const parent = Math.floor((i - 1) / 2);
        if (arr[i][0] >= arr[parent][0]) break;
        [arr[i], arr[parent]] = [arr[parent], arr[i]];
        i = parent;
    }
};
