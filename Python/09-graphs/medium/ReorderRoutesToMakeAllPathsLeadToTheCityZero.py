class Solution:
    # Time = O(n)   ,   Space = O(n)
    def minReorder(self, n: int, connections: list[list[int]]) -> int:
        neighbor = [[] for _ in range(n)]
        for f , t in connections:
            neighbor[f].append((t, 1))
            neighbor[t].append((f, 0))
        visited = [False] * n
        visited[0] = True
        s = [0]
        res = 0
        while s:
            x = s.pop()
            for y , d in neighbor[x]:
                if not visited[y]:
                    visited[y] = True
                    s.append(y)
                    res += d
        return res
