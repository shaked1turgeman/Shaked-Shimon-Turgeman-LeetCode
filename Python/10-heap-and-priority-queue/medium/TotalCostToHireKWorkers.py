import heapq
class Solution:
    # Time = O(c + k * log(c + 1))   ,   Space = O(c)
    # c = candidates
    def totalCost(self, costs: list[int], k: int, candidates: int) -> int:
        res, l, r, lh, rh = 0, 0, len(costs) - 1, [], []
        while len(rh) < candidates and l <= r:    
            rh.append(costs[r])
            r -= 1
        while l < candidates and l <= r:
            lh.append(costs[l])
            l += 1
        heapq.heapify(lh)
        heapq.heapify(rh)
        while k:
            if lh and (not rh or lh[0] <= rh[0]):
                res += heapq.heappop(lh)
                if l <= r:
                    heapq.heappush(lh,costs[l])
                    l += 1
            else:
                res += heapq.heappop(rh)
                if l <= r:
                    heapq.heappush(rh,costs[r])
                    r -= 1
            k -= 1
        return res
