class Solution:
    # Time = O(n + k) average
    # Auxiliary Space = O(n)
    # Total Space = O(n + k)
    def findingUsersActiveMinutes(self, logs: list[list[int]], k: int) -> list[int]:
        users = {}
        for user_id,time in logs:
            users.setdefault(user_id, set()).add(time)
        res = [0]*k
        for v in users.values(): res[len(v)-1] += 1
        return res
