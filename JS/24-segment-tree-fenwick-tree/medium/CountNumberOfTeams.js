/**
 * @param {number[]} rating
 * @return {number}
 */
var numTeams = function(rating) {
    let max = 0 , res = 0;
    for(let i = 0; i < rating.length; i++) max = Math.max(max,rating[i]);
    let left = new FenTree(max) , right = new FenTree(max);
    for(let i = 0; i < rating.length; i++)  right.update(rating[i] , 1);
    for(let i = 0; i < rating.length; i++){
        right.update(rating[i] , -1);
        const leftSmaller = left.prefixSum(rating[i] - 1);
        const rightSmaller = right.prefixSum(rating[i] - 1);
        const leftGreater = i - leftSmaller;
        const rightGreater = rating.length - i - 1 - rightSmaller;
        res += leftSmaller * rightGreater + leftGreater * rightSmaller;
        left.update(rating[i] , 1);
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
