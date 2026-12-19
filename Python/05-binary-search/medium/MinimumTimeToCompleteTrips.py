class Solution:
    # Time = O(n * log(T + 1))
    # Space = O(1)
    # n = len(time)
    # T = min(time) * totalTrips
    def minimumTime(self, time: list[int], totalTrips: int) -> int:
        n, l, r = len(time), 1, min(time) * totalTrips
        while r > l:
            t, mid = 0, l + (r - l) // 2
            for i in range(n):  t += mid // time[i]
            if t >= totalTrips: r = mid
            else: l = mid + 1
        return l 
