// Time = O(n log n)   ,   Space = O(n)
/**
 * @param {number[]} fruits
 * @param {number[]} baskets
 * @return {number}
 */
var numOfUnplacedFruits = function(fruits, baskets) {
    let tree = new MaxSegmentTree(baskets) , res = 0;
    for(let i = 0; i < fruits.length; i++){
        let location = tree.findFirst(fruits[i]);
        if(location === -1) res++;
        else    tree.update(location); 
    }
    return res;
};

var MaxSegmentTree = class{
    // Time = O(n)   ,   Space = O(n)
    /**
    * @param {number[]} baskets
    */
    constructor(baskets) {
        this.n = baskets.length;
        let size = 1;
        while(size < baskets.length)    size *= 2;
        this.size = size;
        this.tree = new Array(2 * size).fill(0);
        for(let i = 0; i < baskets.length; i++) this.tree[i + size] = baskets[i];
        for(let i = size - 1; i > 0; i--){
            const leftChild  = 2 * i;
            const rightChild = 2 * i + 1;
            this.tree[i] = Math.max(this.tree[leftChild], this.tree[rightChild]);
        }
    };

    // Time: O(log n)   ,   Space: O(1)
    /** 
    * @param {number} index 
    * @return {void}
    */
    update(index){
        index += this.size;
        this.tree[index] = 0;
        while(index > 1){
            index = Math.floor(index / 2);
            const leftChild  = 2 * index;
            const rightChild = 2 * index + 1;
            this.tree[index] = Math.max(this.tree[leftChild], this.tree[rightChild]);
        }
    };

    // Time: O(log n)   ,   Space: O(1)
    /** 
    * @param {number} value 
    * @return {number}
    */
    findFirst(value){
        if(this.tree[1] < value)    return -1;
        let i = 1;
        while(i < this.size){
            if(this.tree[2 * i] >= value)   i = 2 * i;
            else    i = 2 * i + 1;
        }
        return i - this.size;
    };
};
