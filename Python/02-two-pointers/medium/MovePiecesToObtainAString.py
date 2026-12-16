class Solution:
    # Time = O(n)   ,   Space = O(1)
    def canChange(self, start: str, target: str) -> bool:
        s, t, n = 0, 0, len(start)
        while s < n or t < n:
            while s < n and start[s] == "_": s += 1
            while t < n and target[t] == "_": t += 1
            if (s == n and t < n) or (t == n and s < n):   return False 
            elif s < n and t < n and start[s] != target[t]:   return False
            elif s < n and t < n and start[s] == "R" and s > t:     return False
            elif s < n and t < n and start[s] == "L" and s < t:     return False
            s += 1
            t += 1
        return True
