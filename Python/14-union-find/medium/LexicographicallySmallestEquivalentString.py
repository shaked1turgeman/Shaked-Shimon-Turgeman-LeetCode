class Solution:
    # Time = O(n + m)   ,   Space = O(m)
    # n = len(s1) , m = len(baseStr)
    def smallestEquivalentString(self, s1: str, s2: str, baseStr: str) -> str:
        uf = UnionFind(26)
        for i in range(len(s2)):    uf.union(ord(s1[i]) - ord('a'),ord(s2[i]) - ord('a'))
        res = []
        for i in range(len(baseStr)):   
            res.append(chr(uf.find(ord(baseStr[i] ) - 97) + ord('a')))
        return "".join(res)

class UnionFind:
    # Time = O(1)   ,   Space = O(1)
    def __init__(self, n):
        self.parent = list(range(n))

    # Time = O(1)   ,   Space = O(1)
    def find(self, x: int) -> int:
        y = x
        while self.parent[y] != y:      y = self.parent[y]
        c = x
        while c != self.parent[c]:
            i = self.parent[c]
            self.parent[c] = y
            c = i
        return y

    # Time = O(1)   ,   Space = O(1)
    def union(self, x: int, y: int) -> bool:
        rootX = self.find(x)
        rootY = self.find(y)
        if rootX == rootY: return False
        if rootX < rootY:
            self.parent[rootY] = rootX
        else:
            self.parent[rootX] = rootY
        return True
