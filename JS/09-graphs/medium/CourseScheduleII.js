// Time: O(V + E)   ,   Space: O(V + E)
/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {number[]}
 */
var findOrder = function(numCourses, prerequisites) {
    const queue = [], res = [];
    let front = 0;
    const indegree = new Array(numCourses).fill(0);
    const adj = Array.from({ length: numCourses }, () => []);
    for(const [a,b] of prerequisites){
        adj[b].push(a);
        indegree[a]++;
    }
    for (let i = 0; i < numCourses; i++)  if (indegree[i] === 0)  queue.push(i);
    while(front<queue.length){
        let course = queue[front++];
        res.push(course);
        for(const dep of adj[course]){
            indegree[dep]--;
            if(indegree[dep] === 0) queue.push(dep);
        }   
    }
    return res.length === numCourses ? res : [];
};
