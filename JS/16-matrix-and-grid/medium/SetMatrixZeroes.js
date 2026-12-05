// Time: O(m * n)   ,   Space: O(1)
/**
 * @param {number[][]} matrix
 * @return {void} Do not return anything, modify matrix in-place instead.
 */
var setZeroes = function(matrix) {
  let r = false , c = false;
  for(let i = 0; i < matrix.length; i++){
    for(let j = 0; j < matrix[0].length; j++){
        if(i === 0 && matrix[i][j] === 0)   {r = true; if(j === 0)  c = true;}
        else if(j === 0 && matrix[i][j] === 0)  c = true;
        else if(matrix[i][j] === 0) {matrix[0][j] = 0;    matrix[i][0] = 0;}
    }
  }
  for (let i = 1; i < matrix.length; i++)  {
    if(matrix[i][0] === 0) 
        for(let j = 1; j < matrix[i].length; j++)  matrix[i][j] = 0;
  }
  for (let j = 1; j < matrix[0].length; j++){
    if(matrix[0][j] === 0) for(let i = 1; i < matrix.length; i++)   matrix[i][j] = 0;
  }
  if(r)   for(let j = 0; j < matrix[0].length; j++)   matrix[0][j] = 0;
  if(c)   for(let i = 0; i < matrix.length; i++)    matrix[i][0] = 0;
};
