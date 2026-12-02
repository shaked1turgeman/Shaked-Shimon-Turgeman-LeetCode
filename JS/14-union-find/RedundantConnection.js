/**
 * @param {number[][]} edges
 * @return {number[]}
 */
var findRedundantConnection = function(edges) {
    var find = function(x) {
        if (parent[x] !== x)    parent[x] = find(parent[x]);
        return parent[x];
    };

    var union = function(a, b) {
        let rootA = find(a) , rootB = find(b);
        if (rootA === rootB) return false;
        if (size[rootA] < size[rootB])   [rootA, rootB] = [rootB, rootA];
        parent[rootB] = rootA;
        size[rootA] += size[rootB];
        return true;
    };

    const n = edges.length;
    const parent = Array.from({length: n + 1}, (_, i) => i);
    const size = new Array(n + 1).fill(1);
    let res = [];
    for(const edge of edges)    if(!union(edge[0],edge[1]))  res = edge;
    return res;
};
