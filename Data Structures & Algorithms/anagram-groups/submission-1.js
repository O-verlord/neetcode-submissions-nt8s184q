class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
                let res = new Map();

        for (let i in strs){
            let count = new Array(26).fill(0);
            for(let c of strs[i]){
                count[c.charCodeAt(0) - 'a'.charCodeAt(0)]++
            }
            res.set(count.toString(), [...res.get(count.toString())||[], strs[i]])
        } 
        return [...res.values()];
    }
}
