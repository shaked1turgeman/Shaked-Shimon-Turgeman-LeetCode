/**
 * @param {string[]} equations
 * @return {boolean}
 */
var equationsPossible = function(equations) {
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

    const parent = Array.from({ length: 26 }, (_, i) => i);
    const size = new Array(26).fill(1);
    for (const eq of equations)
        if (eq[1] === "=") 
            {const a = eq.charCodeAt(0) - 97 , b = eq.charCodeAt(3) - 97;   union(a, b);}
    for (const eq of equations) 
        if (eq[1] === "!" && find(eq.charCodeAt(0)-97) === find(eq.charCodeAt(3)-97))
            return false;
    return true;
};
