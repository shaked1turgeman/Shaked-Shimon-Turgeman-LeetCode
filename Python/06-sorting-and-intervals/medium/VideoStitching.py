class Solution:
    # Time = O(n log n)   ,   Space = O(n)
    def videoStitching(self, clips: list[list[int]], time: int) -> int:
        clips.sort(key=lambda x: (x[0]))
        i, c, far, end = 0, 0, 0, 0
        while end < time:
            while i < len(clips) and clips[i][0] <= end:
                far = max(far , clips[i][1])
                i += 1
            if far == end: return -1
            else:   
                end = far
                c += 1
        return c
