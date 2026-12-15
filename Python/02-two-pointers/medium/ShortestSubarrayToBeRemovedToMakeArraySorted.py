class Solution:
    # Time  = O(n)   ,   Space = O(1)
    def findLengthOfShortestSubarray(self, arr: list[int]) -> int:
        l, r = 0, len(arr) - 1
        while r > 0 and arr[r - 1] <= arr[r]:  r -= 1
        while l < len(arr) - 1 and arr[l + 1] >= arr[l]:  l += 1
        if l == len(arr) - 1: return 0
        res = min(len(arr) - l - 1, r)
        i, j = 0, r
        while i <= l and j < len(arr):
            if arr[i] <= arr[j]:    
                res = min(j - i - 1, res)
                i += 1
            else arr[i] > arr[j]: j += 1
        return res
