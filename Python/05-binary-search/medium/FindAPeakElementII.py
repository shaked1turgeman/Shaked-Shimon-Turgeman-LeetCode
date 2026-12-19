class Solution:
    # Time = O(n * log(m + 1))   ,   Space = O(1)
    def findPeakGrid(self, mat: list[list[int]]) -> list[int]:
        m, n = len(mat), len(mat[0])
        l, r = 0, m - 1
        while r >= l:
            mid = l + (r - l) // 2
            value = max(mat[mid])
            col = mat[mid].index(value)
            if mid > 0 and mat[mid - 1][col] > value:   r = mid - 1
            elif mid < m - 1 and mat[mid + 1][col] > value: l = mid + 1
            else: return [mid,col]
