/**
 * @param {number} n
 * @param {number[][]} connections
 * @return {number}
 */
var makeConnected = function(n, connections) {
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

    if (connections.length < n - 1) return -1;
    const size = new Array(n).fill(1) ,  parent = [];
    let count = n;
    for (let i = 0; i < n; i++) parent[i] = i;
    for (const [a, b] of connections)     if (union(a, b)) count--;
    return count-1;
};
