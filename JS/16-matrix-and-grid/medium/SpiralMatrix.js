// Time: O(m * n)   ,   Space: O(1) — excluding output array
/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var spiralOrder = function(matrix) {
    let t = 0 , b = matrix.length - 1 , l = 0 , r = matrix[0].length - 1 , res = [];
    while(t <= b && l <= r){
        let x = l;
        while(x <= r) {res.push(matrix[t][x]);    x++;}
        t++;
        let y = t;
        while(y <= b) {res.push(matrix[y][r]);    y++;}
        r--;
        if (t <= b) {
            let w = r;
            while (w >= l) {res.push(matrix[b][w]);     w--;}
            b--;
        }
        if (l <= r) {
            let z = b;
            while (z >= t) {res.push(matrix[z][l]);     z--;}
            l++;
        }
    }
    return  res; 
};
