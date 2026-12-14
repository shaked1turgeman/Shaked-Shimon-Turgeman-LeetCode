class Solution:
    # Time = O(n)   ,   Space = O(n)
    """
    :type rectangles: List[List[int]]
    :rtype: int
    """
    def interchangeableRectangles(self, rectangles: list[list[int]]) -> int:
        s = {}
        res = 0
        for x in rectangles: 
            ratio = x[0] / x[1]
            s[ratio] = s.get(ratio, 0) + 1
        for r in s.values():   res += (r*(r-1))//2
        return res  
