// Time: O((k + 1) * (n + E))   ,   Space: O(n)
/**
 * @param {number} n
 * @param {number[][]} flights
 * @param {number} src
 * @param {number} dst
 * @param {number} k
 * @return {number}
 */
var findCheapestPrice = function(n, flights, src, dst, k) {
    let dist = new Array(n).fill(Infinity) , i = k;
    dist[src] = 0;
    while(i >= 0){
        let nextDist = [...dist];
        for(const [from,to,price] of flights){
            nextDist[to] = Math.min(nextDist[to], dist[from] + price);
        }
        dist = nextDist;
        i--;
    }
    return dist[dst] === Infinity ? -1 : dist[dst];
};
