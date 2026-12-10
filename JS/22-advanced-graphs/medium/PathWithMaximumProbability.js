// Time: O(n + E * log(n))
// Space: O(n + E)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} succProb
 * @param {number} start_node
 * @param {number} end_node
 * @return {number}
 */
var maxProbability = function(n, edges, succProb, start_node, end_node) {
    let dij = new Array(n).fill(0) , heap = [];
    dij[start_node] = 1;
    const graph = Array.from({ length: n}, () => []);
    for(let i = 0; i < edges.length; i++) {
        graph[edges[i][1]].push([edges[i][0], succProb[i]]);
        graph[edges[i][0]].push([edges[i][1], succProb[i]]);
    }  
    heapPush(heap, [1, start_node]);
    while(heap.length > 0){
        const [probability, node] = heapPop(heap);
        if (node === end_node) return probability;
        if (probability < dij[node]) continue;
        for (const [neighbor, weight] of graph[node]) {
            const newProb = probability * weight;
            if (newProb > dij[neighbor])
                {dij[neighbor] = newProb;    heapPush(heap, [newProb, neighbor]);}
        }
    }
    return dij[end_node];
};

// Time: O(log n)
// Auxiliary Space: O(1)
var heapPop = function(arr) {
    if(arr.length === 1)    return arr.pop();
    const max = arr[0];
    [arr[0] , arr[arr.length - 1]] = [arr[arr.length - 1] , arr[0]];
    arr.pop();
    //Heapify Down
    let i = 0;
    while (true) {
        const lc = 2 * i + 1 , rc = 2 * i + 2;
        let largest = i;
        if (lc < arr.length && arr[lc][0] > arr[largest][0])    largest = lc;
        if (rc < arr.length && arr[rc][0] > arr[largest][0])    largest = rc;
        if (largest === i) break;
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        i = largest;
    }
    return max;
};

// Time: O(log n)
// Auxiliary Space: O(1)
var heapPush = function(arr, x) {
    arr.push(x);
    //Heapify Up
    let i = arr.length - 1;
    while (i > 0) {
        const parent = Math.floor((i - 1) / 2);
        if (arr[i][0] <= arr[parent][0]) break;
        [arr[i], arr[parent]] = [arr[parent], arr[i]];
        i = parent;
    }
};
