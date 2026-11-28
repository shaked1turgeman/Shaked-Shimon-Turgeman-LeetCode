// Time: O(V + E)   ,   Space: O(V + E)
/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
var canFinish = function(numCourses, prerequisites) {
    const queue = [];
    let front = 0, completed = 0;
    const indegree = new Array(numCourses).fill(0);
    const adj = Array.from({ length: numCourses }, () => []);
    for(const [a,b] of prerequisites){
        adj[b].push(a);
        indegree[a]++;
    }
    for (let i = 0; i < numCourses; i++)  if (indegree[i] === 0)  queue.push(i);
    while(front<queue.length){
        let course = queue[front++];
        completed++;
        for(const dep of adj[course]){
            indegree[dep]--;
            if(indegree[dep] === 0) queue.push(dep);
        }   
    }
    return completed === numCourses;
};
