class Solution(object):
    # Time = O(n)   ,   Space = O(n)
    """
    :type arr: List[int]
    :rtype: bool
    """
    def uniqueOccurrences(self, arr):
        freq = {}
        for x in arr:   freq[x] = freq.get(x, 0) + 1
        s = set(freq.values())
        return len(s) == len(freq)
