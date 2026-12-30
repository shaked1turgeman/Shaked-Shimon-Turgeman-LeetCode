class Solution:
    # Time = O(V + E * alpha(V))   ,   Space = O(V)
    def validPath(self, n: int, edges: list[list[int]], source: int, destination: int) -> bool:
        uf = UnionFind(n)
        for x,y in edges:   uf.union(x , y)  
        return uf.connected(source , destination)

class UnionFind:
    # Time = O(n)   ,   Space = O(n)
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n

    # Time = O(alpha(n))   ,   Space = O(1)
    def find(self, x: int) -> int:
        y = x
        while self.parent[y] != y:      y = self.parent[y]
        c = x
        while c != self.parent[c]:
            i = self.parent[c]
            self.parent[c] = y
            c = i
        return y

    # Time = O(alpha(n))   ,   Space = O(1)
    def union(self, x: int, y: int) -> None:
        rootX = self.find(x)
        rootY = self.find(y)
        if rootX == rootY: return
        if self.size[rootX] > self.size[rootY]:
            self.size[rootX] += self.size[rootY]
            self.parent[rootY] = rootX
        else:
            self.size[rootY] += self.size[rootX]
            self.parent[rootX] = rootY

    # Time = O(alpha(n))   ,   Space = O(1)
    def connected(self, x: int, y: int) -> bool:
        return self.find(x) == self.find(y)
