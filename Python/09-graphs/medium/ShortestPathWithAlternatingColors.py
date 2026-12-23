from collections import deque
class Solution:
    # Time = O(V + E)   ,   Space = O(V + E)
    def shortestAlternatingPaths(self, n: int, redEdges: list[list[int]], blueEdges: list[list[int]]) -> list[int]:
        visited = [[False, False] for _ in range(n)]
        visited[0][0] = True
        visited[0][1] = True
        q = deque([(0, 0), (0, 1)])
        res = [-1] * n
        res[0] = 0
        neighbor = [[] for _ in range(n)]
        distance = 0
        for u, v in redEdges:       neighbor[u].append((v, 0))
        for u, v in blueEdges:      neighbor[u].append((v, 1))
        while q:
            size = len(q)
            while size:
                x = q.popleft()
                if res[x[0]] == -1: res[x[0]] = distance
                for v, c in neighbor[x[0]]:
                    if x[1] != c and not visited[v][c]:
                        visited[v][c] = True
                        q.append((v,c))
                size -= 1
            distance += 1
        return res
