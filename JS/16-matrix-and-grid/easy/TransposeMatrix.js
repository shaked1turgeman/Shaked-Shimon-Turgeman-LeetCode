// Time = O(m*n)   ,   Space = O(m*n)
/**
 * @param {number[][]} matrix
 * @return {number[][]}
 */
var transpose = function(matrix) {
    const m = matrix.length , n = matrix[0].length;
    const res = Array.from({ length: n }, () => new Array(m));
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++)  res[j][i] = matrix[i][j];
    }
    return res;
};
