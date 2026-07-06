// Problem: Two Sum | Difficulty: Easy
// Link: https://leetcode.com/problems/two-sum/
// Approach: HashMap — store complement as key, return indices on match
// Time: O(n) | Space: O(n)

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    const seen = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (seen.has(complement)) return [seen.get(complement), i];
        seen.set(nums[i], i);
    }
};
