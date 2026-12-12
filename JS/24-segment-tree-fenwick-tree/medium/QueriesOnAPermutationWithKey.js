// Time = O((m + q) * log(m + q))   ,   Space = O(m + q)
/**
 * @param {number[]} queries
 * @param {number} m
 * @return {number[]}
 */
var processQueries = function(queries, m) {
    let res = [] , pos = new Array(m + 1).fill(0);
    let fen = new FenTree(m + queries.length) , front = queries.length; 
     for(let i = 1; i < m + 1; i++){
        pos[i] = i + queries.length; 
        fen.update(pos[i],1);
    } 
    for(let i = 0; i < queries.length; i++){
        const index = fen.prefixSum(pos[queries[i]] - 1);
        res.push(index);
        fen.update(pos[queries[i]],-1);
        pos[queries[i]] = front;
        fen.update(front,1);
        front--;
    }
    return res;
};

var FenTree = class{
    // Time = O(n)   ,   Space = O(n)
    constructor(n) {
        this.n = n;
        this.tree = new Array(n + 1).fill(0);
    }

//  Time = O(log n)   ,   Space = O(1)
    update(index, delta) {
        if(index === 0) return;
        while(index < this.n + 1){
            this.tree[index] += delta;
            index += index & -index;
        }
    }

    // Time = O(log(n))   ,   Space = O(1)
    prefixSum(index) {
        let res = 0;
        while(index > 0){
            res += this.tree[index];
            index -= -index&index;
        }
        return res;
    }
};
