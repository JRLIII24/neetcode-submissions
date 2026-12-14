class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) {
            return false
        }
        const counts = new Map();
        for(let i = 0; i < s.length; i++) {
            const char = s[i];
            counts.set(char, (counts.get(char)||0) + 1)
        }
        for (let i = 0; i < t.length; i++) {
            const char = t[i];
                if (counts.has(char)) {
                    counts.set(char, counts.get(char) - 1);
                    if (counts.get(char) === 0) {
                        counts.delete(char);
                }
            } // 1. closes if (counts.has(char))
        }     // 2. closes the second for loop

        return counts.size === 0; // goes right here!
    }         // 3. closes isAnagram
}

//check the length of s and t to compare if they are different not anagrams
//I am looping over the s string and assigning each character in the string
//into the map 