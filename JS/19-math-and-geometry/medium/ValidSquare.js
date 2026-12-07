// Time = O(1)   ,   Space = O(1)
/**
 * @param {number[]} p1
 * @param {number[]} p2
 * @param {number[]} p3
 * @param {number[]} p4
 * @return {boolean}
 */
var validSquare = function(p1, p2, p3, p4) {
    const res = [];
    res.push((p2[0]-p1[0]) ** 2 + (p2[1]-p1[1]) ** 2);
    res.push((p3[0]-p2[0]) ** 2 + (p3[1]-p2[1]) ** 2);
    res.push((p4[0]-p3[0]) ** 2 + (p4[1]-p3[1]) ** 2);
    res.push((p1[0]-p4[0]) ** 2 + (p1[1]-p4[1]) ** 2);
    res.push((p1[0]-p3[0]) ** 2 + (p1[1]-p3[1]) ** 2);
    res.push((p2[0]-p4[0]) ** 2 + (p2[1]-p4[1]) ** 2);
    res.sort((a,b)=>a - b);
    return res[0]===res[1]&&res[1]===res[2]&&res[2]===res[3]&&res[4]===res[5]&&res[0]>0;
};
