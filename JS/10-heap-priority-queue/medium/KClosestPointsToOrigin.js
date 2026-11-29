// Time: O(n log k)   ,   Space: O(k)
/**
 * @param {number[][]} points
 * @param {number} k
 * @return {number[][]}
 */
var kClosest = function(points, k) {
    const heap = new MaxPriorityQueue(point => point[0] ** 2 + point[1] ** 2);
    for(let point of points){
        if(heap.size()<k)   heap.enqueue(point);
        else if(heap.front()[0]**2 + heap.front()[1]**2 > point[0]**2 + point[1]**2) 
            {heap.enqueue(point);  heap.dequeue();}
    }
    const res = [];
    while (heap.size() > 0)     res.push(heap.dequeue());
    return res;
};
