// Time = O(n**2)   ,   Space = O(n)
/**
 * @param {number[][]} points
 * @return {number}
 */
var minCostConnectPoints = function(points) {
    const n = points.length;
    const visited = new Array(n).fill(false) , minDist = new Array(n).fill(Infinity);
    minDist[0] = 0;
    visited[0] = true;
    for(let i = 1; i < n; i++){
        const x = Math.abs(points[i][0] - points[0][0]);
        const y = Math.abs(points[i][1] - points[0][1]);
        minDist[i] = x + y;
    }
    let left = n-1 , total = 0;
    while(left > 0){
        let min = Infinity , index = 0;
        for(let j = 0; j < n; j++){
            if (!visited[j] && min > minDist[j]) {min = minDist[j];   index = j;}
        }
        total += minDist[index];
        visited[index] = true;
        for(let j = 0; j < n; j++){
            if(!visited[j]){
                const x = Math.abs(points[index][0] - points[j][0]);
                const y = Math.abs(points[index][1] - points[j][1]);
                minDist[j] = Math.min(minDist[j] , x + y);
            }
        }
        left--;
    }
    return total;
};
