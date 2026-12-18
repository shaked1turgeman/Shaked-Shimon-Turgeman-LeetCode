class Solution:
    def exclusiveTime(self, n: int, logs: list[str]) -> list[int]:
        s, p, res = [], 0, [0] * n
        for i in range(len(logs)):
            fid, act, ts = logs[i].split(":")
            fid, ts = int(fid), int(ts)
            if act == "start":
                if s:  
                    res[s[-1]] += ts - p
                p = ts
                s.append(fid)
            else:
                res[s[-1]] += ts - p + 1
                s.pop()
                p = ts + 1
        return res
