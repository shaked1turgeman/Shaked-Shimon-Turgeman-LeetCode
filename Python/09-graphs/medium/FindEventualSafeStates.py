class Solution:
    # Iterative DFS with three-state cycle detection.
    # Each stack entry stores a node and its next neighbor index,
    # simulating the recursive call stack.
    # A node is marked safe only after all its neighbors are safe.

    # Time = O(V + E)
    # Auxiliary Space = O(V)
    # Output Space = O(V)
    def eventualSafeNodes(self, graph: list[list[int]]) -> list[int]:
        n = len(graph)
        s, res, state = [], [], [0] * n
        for i in range(n): 
            if state[i] == 0:
                s = [(i, 0)]
                state[i] = 1
                while s:
                    node, idx = s[-1]
                    if idx == len(graph[node]):
                        state[node] = 2
                        s.pop()
                        continue
                    neighbor = graph[node][idx]
                    if state[neighbor] == 1:    break
                    if state[neighbor] == 2:    s[-1] = (node, idx + 1)
                    if state[neighbor] == 0:
                        s[-1] = (node, idx + 1)
                        state[neighbor] = 1
                        s.append((neighbor,0))
        for i in range(n):
            if state[i] == 2:   res.append(i)
        return res
