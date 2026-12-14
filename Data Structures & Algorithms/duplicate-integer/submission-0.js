class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const seen = new Map();
        for(let i = 0; i < nums.length; i++) {
            let duplicate = nums[i]
            if(seen.has(duplicate)) {
                return true
            }
            seen.set(duplicate, i)
        }
        return false;
    }
}
