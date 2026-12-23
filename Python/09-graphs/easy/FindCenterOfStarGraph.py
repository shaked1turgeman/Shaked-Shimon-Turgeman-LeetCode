class Solution:
    # Time = O(1)   ,   Space = O(1)
    def findCenter(self, edges: list[list[int]]) -> int:
        if edges[0][0] == edges[1][0] or edges[0][0] == edges[1][1]:  return edges[0][0]
        else:   return edges[0][1]
