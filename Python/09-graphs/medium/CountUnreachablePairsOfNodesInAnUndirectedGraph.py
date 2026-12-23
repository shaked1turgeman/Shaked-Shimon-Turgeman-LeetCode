class Solution:
    # Time = O(V + E)
    # Space = O(V + E)

    # Approach:
    # Use iterative DFS to find the size of each connected component.
    # Multiply each component's size by the total number of previously
    # visited nodes in other components to count unreachable pairs.
    def countPairs(self, n: int, edges: list[list[int]]) -> int:
        neighbor = [[] for _ in range(n)]
        visited = [False] * n
        t, res, s = 0, 0, []
        for u, v in edges:
            neighbor[u].append(v)
            neighbor[v].append(u)
        for i in range(n):
            if not visited[i]:
                visited[i] = True
                s.append(i)
                c = 0
                while s:
                    x = s.pop()
                    c += 1
                    for j in neighbor[x]:
                        if not visited[j]:
                            visited[j] = True
                            s.append(j)
                res += c * t
                t += c
        return res
