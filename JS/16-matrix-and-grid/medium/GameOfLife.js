// Time: O(m * n)   ,   Space: O(1)
/** Cell states:
    * 0 = dead -> dead
    * 1 = alive -> alive
    * -1 = dead -> alive (becomes 1 in the second pass)
    * 2 = alive -> dead (becomes 0 in the second pass)
    * When counting live neighbors, count both 1 and 2,
    * because they were alive in the original board.
 */ 
/**
 * @param {number[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var gameOfLife = function(board) {
    let m = board.length , n = board[0].length;
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            let c = 0;
            if(j+1<n)   {
                if(board[i][j+1] === 1 || board[i][j+1] === 2) c++;
                if(i+1<m && (board[i+1][j+1] === 1 || board[i+1][j+1] === 2))  c++;
                if(i-1>=0 && (board[i-1][j+1] === 1 || board[i-1][j+1] === 2)) c++;
            }
            if(j-1>=0){
                if(board[i][j-1] === 1 || board[i][j-1] === 2) c++;
                if(i+1<m && (board[i+1][j-1] === 1 || board[i+1][j-1] === 2))  c++;
                if(i-1>=0 && (board[i-1][j-1] === 1 || board[i-1][j-1] === 2)) c++;
            }
            if(i-1>=0 && (board[i-1][j] === 1 || board[i-1][j] === 2)) c++;
            if(i+1<m && (board[i+1][j] === 1 || board[i+1][j] === 2)) c++;
            if(board[i][j] === 1 && (c<2 || c>3))  board[i][j] = 2;
            else if(board[i][j] === 0 && c === 3) board[i][j] = -1;
        }
    }
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            if(board[i][j] === -1)  board[i][j] = 1;
            else if(board[i][j] === 2)  board[i][j] = 0;
        }
    }
};
