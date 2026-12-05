// Time: O(n^2)   ,   Space: O(1)
/**
 * @param {number[][]} matrix
 * @return {void} Do not return anything, modify matrix in-place instead.
 */
var rotate = function(matrix) {
    for(let i = 0; i < matrix.length; i++){
        for(let j = i + 1; j < matrix.length; j++){
            [matrix[i][j],matrix[j][i]] = [matrix[j][i],matrix[i][j]];
        }
    }
    for(let i = 0; i < matrix.length; i++){
        let l = 0 , r = matrix.length - 1;
        while(l<r){
            [matrix[i][l],matrix[i][r]] = [matrix[i][r],matrix[i][l]];
            l++;
            r--;
        }  
    }
};
