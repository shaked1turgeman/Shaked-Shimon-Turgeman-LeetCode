/**
 * @param {number[][]} isConnected
 * @return {number}
 */
var findCircleNum = function(isConnected) {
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

    const n = isConnected.length , size = new Array(n).fill(1) ,  parent = [];
    let count = n;
    for (let i = 0; i < n; i++) parent[i] = i;
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) 
            if (isConnected[i][j] === 1 && union(i, j))  count--;
    }
    return count;
};
