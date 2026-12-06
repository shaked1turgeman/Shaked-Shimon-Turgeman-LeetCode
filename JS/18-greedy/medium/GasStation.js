// Time = O(n)   ,   Space = O(1)
/**
 * @param {number[]} gas
 * @param {number[]} cost
 * @return {number}
 */
var canCompleteCircuit = function(gas, cost) {
    let i = 0 , start = 0 , tank = 0 , total = 0;
    while(i < gas.length){
        total += gas[i] - cost[i];
        tank += gas[i] - cost[i];
        if(tank < 0) {start = i+1; tank = 0;}
        i++;
    }
    return total >= 0 ? start : -1;
};
