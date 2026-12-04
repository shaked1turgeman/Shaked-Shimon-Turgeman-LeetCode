/**
 * @param {string[][]} accounts
 * @return {string[][]}
 */
var accountsMerge = function(accounts) {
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
    
    const n = accounts.length , parent = Array.from({ length: n }, (_, i) => i);
    const size = new Array(n).fill(1) , res = [];
    const map = new Map() , groups = new Map();
    for(let i = 0; i<accounts.length; i++){
        for(let j = 1; j < accounts[i].length; j++){
            if(!map.has(accounts[i][j])) map.set(accounts[i][j],i);
            else union(map.get(accounts[i][j]),i);
        }
    }
    for(const x of map.keys()){
        const root = find(map.get(x));
        if(groups.has(root))    groups.get(root).push(x);
        else groups.set(root,[x]);
    }
    for (const [root, emails] of groups) {
        const merged = [accounts[root][0], ...emails.sort()];
        res.push(merged);
    }
    return res;
};
