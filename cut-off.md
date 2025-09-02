# Cut-off Calculation - Detailed Example

## How Cut-off Works

The cut-off is calculated as **75% of the highest score** achieved by any student in that particular test.

### Formula:

```javascript
const highestScore = perf.length ? perf[0].score : 0;
const cutoff = highestScore * 0.75; // 75% of highest score
```

## Real Example Scenario

Let's say 5 students took a "Speed Math" test with 20 questions:

### Test Configuration:

- **Total Questions:** 20
- **Marks per Question:** +1
- **Negative Marks:** -0.25
- **Maximum Possible Score:** 20

### Student Performance:

| Student    | Correct | Incorrect | Unattempted | Score Calculation                 | Final Score |
| ---------- | ------- | --------- | ----------- | --------------------------------- | ----------- |
| **Rahul**  | 18      | 2         | 0           | (18 × 1) - (2 × 0.25) = 18 - 0.5  | **17.5**    |
| **Priya**  | 16      | 1         | 3           | (16 × 1) - (1 × 0.25) = 16 - 0.25 | **15.75**   |
| **Amit**   | 15      | 3         | 2           | (15 × 1) - (3 × 0.25) = 15 - 0.75 | **14.25**   |
| **Sneha**  | 12      | 4         | 4           | (12 × 1) - (4 × 0.25) = 12 - 1    | **11.0**    |
| **Vikash** | 10      | 6         | 4           | (10 × 1) - (6 × 0.25) = 10 - 1.5  | **8.5**     |

### After Sorting by Score (Highest to Lowest):

| Rank | Student | Score | Status               |
| ---- | ------- | ----- | -------------------- |
| 1    | Rahul   | 17.5  | ✅ **Highest Score** |
| 2    | Priya   | 15.75 |                      |
| 3    | Amit    | 14.25 |                      |
| 4    | Sneha   | 11.0  |                      |
| 5    | Vikash  | 8.5   |                      |

## Cut-off Calculation:

```javascript
// Step 1: Find highest score
const highestScore = 17.5; // Rahul's score

// Step 2: Calculate cut-off (75% of highest)
const cutoff = 17.5 × 0.75 = 13.125
```

### **Cut-off = 13.13** (rounded to 2 decimals)

## Result Analysis:

| Student    | Score | Cut-off | Pass/Fail   | Message                                                  |
| ---------- | ----- | ------- | ----------- | -------------------------------------------------------- |
| **Rahul**  | 17.50 | 13.13   | ✅ **PASS** | "Congratulations, you have reached the desired cut-off!" |
| **Priya**  | 15.75 | 13.13   | ✅ **PASS** | "Congratulations, you have reached the desired cut-off!" |
| **Amit**   | 14.25 | 13.13   | ✅ **PASS** | "Congratulations, you have reached the desired cut-off!" |
| **Sneha**  | 11.00 | 13.13   | ❌ **FAIL** | "Sorry, you have not reached the desired cut-off!"       |
| **Vikash** | 8.50  | 13.13   | ❌ **FAIL** | "Sorry, you have not reached the desired cut-off!"       |

## Frontend Display for Amit (Rank 3):

```
Rank: 3 / 5
Score: 14.25 / 20
Cut-off: 13.13 / 20

✅ "Congratulations, you have reached the desired cut-off!"
```

## Why 75% Cut-off?

### Reasoning:

1. **Not too easy:** 100% would mean only the topper passes
2. **Not too hard:** 50% would let too many students pass
3. **Balanced approach:** 75% ensures good performers pass while maintaining standards
4. **Competitive:** Encourages students to aim for top performance

## Dynamic Nature:

### Scenario A: Easy Test (High Scores)

- **Highest Score:** 19.5
- **Cut-off:** 19.5 × 0.75 = **14.63**
- More students likely to pass

### Scenario B: Difficult Test (Low Scores)

- **Highest Score:** 12.0
- **Cut-off:** 12.0 × 0.75 = **9.00**
- Adjusted cut-off reflects test difficulty

## Key Benefits:

1. **Fair Assessment:** Cut-off adjusts based on test difficulty
2. **Competitive Environment:** Students compete against actual performance
3. **Realistic Standards:** Based on what's actually achievable
4. **Motivation:** Clear target to beat (75% of the best)

This system ensures that the cut-off is always realistic and based on actual student performance rather than arbitrary fixed numbers.
