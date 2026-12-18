class Solution:
    # Time = O(n)   ,   Space = O(n)
    def minLength(self, s: str) -> int:
      m = []
      for i in range(len(s)):
        if (s[i] == "B" or s[i] == "D") and len(m) > 0:
            if (s[i] == "B" and m[-1] == "A") or (s[i] == "D" and m[-1] == "C"):   m.pop()
            else: m.append(s[i])
        else: m.append(s[i])
      return len(m)  
