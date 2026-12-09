// Time: O(n²)
// Space: O(n²) - Quad Tree nodes
// Recursion stack: O(log n)
/**
 * // Definition for a QuadTree node.
 * function _Node(val,isLeaf,topLeft,topRight,bottomLeft,bottomRight) {
 *    this.val = val;
 *    this.isLeaf = isLeaf;
 *    this.topLeft = topLeft;
 *    this.topRight = topRight;
 *    this.bottomLeft = bottomLeft;
 *    this.bottomRight = bottomRight;
 * };
 */

/**
 * @param {number[][]} grid
 * @return {_Node}
 */
var construct = function(grid) {
    return divideAndConquer(grid, 0, 0, grid.length);
};

/**
 * @param {number[][]} mat
 * @param {number} r
 * @param {number} c
 * @param {number} s
 * @return {_Node}
 */
var divideAndConquer = function(mat, r, c, s) {
    if (s === 1)    return new _Node(Boolean(mat[r][c]), true);
    const half = s / 2;
    const tl = divideAndConquer(mat, r, c, half);
    const tr = divideAndConquer(mat, r, c + half, half);
    const bl = divideAndConquer(mat, r + half, c, half);
    const br = divideAndConquer(mat, r + half, c + half, half);
    if (tl.isLeaf && tr.isLeaf && bl.isLeaf && br.isLeaf && tl.val === tr.val &&
        tr.val === bl.val && bl.val === br.val) 
                return new _Node(tl.val, true);
    return new _Node(true, false, tl, tr, bl, br);
};
