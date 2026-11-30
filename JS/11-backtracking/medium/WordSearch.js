/**
 * @param {character[][]} board
 * @param {string} word
 * @return {boolean}
 */
var exist = function(board, word) {
    var backtrack = function (board, r, c, word, i){
        if(i === word.length)   return true;
        if(r < 0 || r > board.length - 1 || c < 0 || c > board[0].length - 1)   
            return false;
        if(board[r][c] !== word[i]) return false;
        const temp = board[r][c];
        board[r][c] = "#";
        const found = backtrack(board, r + 1, c, word, i + 1) ||
        backtrack(board, r - 1, c, word, i + 1) ||
        backtrack(board, r, c + 1, word, i + 1) ||
        backtrack(board, r, c - 1, word, i + 1);
        board[r][c] = temp;
        return found;
    } 
    for(let i = 0; i < board.length; i++){
        for(let j = 0; j < board[0].length; j++)
            if(board[i][j] === word[0] && backtrack(board, i, j, word, 0))  return true;
    }
    return false;
};
