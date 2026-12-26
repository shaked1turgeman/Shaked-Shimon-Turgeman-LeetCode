class Solution:
    def getMaximumGold(self, grid: list[list[int]]) -> int:
        res = 0
        for i in range(len(grid)):
            for j in range(len(grid[0])):
                if grid[i][j] != 0: res = max(res , self.backtracking(grid,i,j))
        return res

    def backtracking(self, grid: list[list[int]], i: int, j: int) -> int: 
        if i < 0 or i >= len(grid) or j < 0 or j >= len(grid[0]): return 0
        if grid[i][j] == 0: return 0
        gold = grid[i][j]
        grid[i][j] = 0
        u = self.backtracking(grid, i + 1, j)
        d = self.backtracking(grid, i - 1, j)
        l = self.backtracking(grid, i, j - 1)
        r = self.backtracking(grid, i, j + 1)
        grid[i][j] = gold
        return gold + max(u, d, l, r)
