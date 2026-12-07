export interface DsaProblem {
  id: string;
  sectionId: string;
  order: number;
  title: string;
  practiceLabel: string | null;
  practiceUrl: string | null;
  youtubeUrl: string | null;
  youtubeNote: string | null;
  articleUrl: string | null;
  articleTitle: string | null;
}

export interface DsaSubsection {
  id: string;
  title: string;
  problems: DsaProblem[];
}

export interface DsaSection {
  id: string;
  number: number;
  title: string;
  subsections: DsaSubsection[];
}

export const DSA_COURSE_URL =
  "https://codeanddebug.in/course/master-dsa-with-leetcode";

export const DSA_SECTIONS: DsaSection[] = [
  {
    "id": "dsa-sec-1",
    "number": 1,
    "title": "1. Basics of programming",
    "subsections": [
      {
        "id": "dsa-sec-1-sub-1",
        "title": "1.1 Time and Space Complexity",
        "problems": [
          {
            "id": "dsa-1",
            "sectionId": "dsa-sec-1",
            "order": 1,
            "title": "Learn about Time and Space Complexity",
            "practiceLabel": "Theory [Watch the Video]",
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/bLm0wgPU-6A",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/time-complexity-and-space-complexity/",
            "articleTitle": "Time Complexity and Space Complexity in DSA | Explained with Examples - Code and Debug - Blog"
          },
          {
            "id": "dsa-2",
            "sectionId": "dsa-sec-1",
            "order": 2,
            "title": "What is TLE Error?",
            "practiceLabel": "Theory [Watch the Video]",
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/YvvAnuOzOSY",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-3",
            "sectionId": "dsa-sec-1",
            "order": 3,
            "title": "Time Complexity of Common Python Operations",
            "practiceLabel": "Theory [Watch the Video]",
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/PLV0f4RAMvI",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          }
        ]
      },
      {
        "id": "dsa-sec-1-sub-2",
        "title": "1.2 Basic Maths Logic Buildup",
        "problems": [
          {
            "id": "dsa-4",
            "sectionId": "dsa-sec-1",
            "order": 4,
            "title": "Extraction of Digits",
            "practiceLabel": "Theory [Watch the Video]",
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/yCMCdSZdIbY",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/extraction-of-digits-in-python/",
            "articleTitle": "Extraction of Digits in Python | Explained Step-by-Step"
          },
          {
            "id": "dsa-5",
            "sectionId": "dsa-sec-1",
            "order": 5,
            "title": "Count Digits",
            "practiceLabel": "Number of Digits - Naukri Code 360",
            "practiceUrl": "https://www.naukri.com/code360/problems/number-of-digits_4538242",
            "youtubeUrl": "https://youtu.be/ww-mxKUIltM",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/python-program-to-count-number-of-digits/",
            "articleTitle": "Python Program to Count Number of Digits | Explained"
          },
          {
            "id": "dsa-6",
            "sectionId": "dsa-sec-1",
            "order": 6,
            "title": "Reverse a number",
            "practiceLabel": "Reverse Integer - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/reverse-integer/description/",
            "youtubeUrl": null,
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/reverse-integer-python-program-explained/",
            "articleTitle": "Leetcode #7 : Reverse Integer Python Program Explained"
          },
          {
            "id": "dsa-7",
            "sectionId": "dsa-sec-1",
            "order": 7,
            "title": "Check palindrome",
            "practiceLabel": "Palindrome Number - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/palindrome-number/description/",
            "youtubeUrl": "https://youtu.be/ecZVpAZ37UI",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/palindrome-number-program-in-python/",
            "articleTitle": "Palindrome Number Program in Python | Leetcode #9"
          },
          {
            "id": "dsa-8",
            "sectionId": "dsa-sec-1",
            "order": 8,
            "title": "Armstrong Number",
            "practiceLabel": "Armstrong Number - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/armstrong-number/description/",
            "youtubeUrl": "https://youtu.be/rzRwIe8UwQQ",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/python-program-to-check-armstrong-number/",
            "articleTitle": "Python Program to Check Armstrong Number | Explained"
          },
          {
            "id": "dsa-9",
            "sectionId": "dsa-sec-1",
            "order": 9,
            "title": "Print all Divisors of a number",
            "practiceLabel": "Number of factors | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/number-of-factors1435/1",
            "youtubeUrl": "https://youtu.be/YoVlGYyWgyw",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/python-program-print-divisors-factors-integer/",
            "articleTitle": "Python Program to Print Divisors/Factors of an Integer"
          },
          {
            "id": "dsa-10",
            "sectionId": "dsa-sec-1",
            "order": 10,
            "title": "Check Prime",
            "practiceLabel": "Prime Number | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/prime-number2314/1",
            "youtubeUrl": null,
            "youtubeNote": "(Do on your own)",
            "articleUrl": "https://codeanddebug.in/blog/check-if-a-number-is-prime-or-not/",
            "articleTitle": "Check if a Number is Prime or Not | GFG"
          }
        ]
      },
      {
        "id": "dsa-sec-1-sub-3",
        "title": "1.3 Recursion Basics",
        "problems": [
          {
            "id": "dsa-11",
            "sectionId": "dsa-sec-1",
            "order": 11,
            "title": "Introduction to Recursion",
            "practiceLabel": "Theory [Watch the Video]",
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/-VwidRe3Ob8",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-12",
            "sectionId": "dsa-sec-1",
            "order": 12,
            "title": "Recursion using Parameters",
            "practiceLabel": "Theory [Watch the Video]",
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/fgurDxhawRw",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-13",
            "sectionId": "dsa-sec-1",
            "order": 13,
            "title": "Functional Recursion",
            "practiceLabel": "Theory [Watch the Video]",
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/UgksZgjPrD4",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-14",
            "sectionId": "dsa-sec-1",
            "order": 14,
            "title": "Print 1 to N without Loop",
            "practiceLabel": "Print 1 To N Without Loop | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/print-1-to-n-without-using-loops-1587115620/1",
            "youtubeUrl": null,
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/python-program-print-1-to-n-without-loops/",
            "articleTitle": "Python Program to Print from 1 to N Without Loops"
          },
          {
            "id": "dsa-15",
            "sectionId": "dsa-sec-1",
            "order": 15,
            "title": "Print N times with Recursion",
            "practiceLabel": "Print GFG n times | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/print-gfg-n-times/1",
            "youtubeUrl": null,
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/print-n-times-with-recursion/",
            "articleTitle": "Print N times with Recursion | GFG"
          },
          {
            "id": "dsa-16",
            "sectionId": "dsa-sec-1",
            "order": 16,
            "title": "Print N to 1 without Loop",
            "practiceLabel": "Print N to 1 without loop | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/print-n-to-1-without-loop/1",
            "youtubeUrl": null,
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/print-n-to-1-without-loop/",
            "articleTitle": "Print N to 1 without loop | Normal Recursion and Backtracking"
          },
          {
            "id": "dsa-17",
            "sectionId": "dsa-sec-1",
            "order": 17,
            "title": "Sum of first N natural numbers without Loop",
            "practiceLabel": "Sum of first n terms | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/sum-of-first-n-terms5843/1",
            "youtubeUrl": null,
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/sum-of-first-n-terms/",
            "articleTitle": "Sum of first n terms | Using Recursion | Explained"
          },
          {
            "id": "dsa-18",
            "sectionId": "dsa-sec-1",
            "order": 18,
            "title": "Factorial of N numbers",
            "practiceLabel": "Factorial | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/factorial5739/1",
            "youtubeUrl": "https://youtu.be/HKltpsIOOro",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/find-factorial-of-number-using-recursion/",
            "articleTitle": "Python Program to Find Factorial of Number Using Recursion"
          },
          {
            "id": "dsa-19",
            "sectionId": "dsa-sec-1",
            "order": 19,
            "title": "Reverse an Array without Loop",
            "practiceLabel": "Reverse sub array | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/reverse-sub-array5620/1",
            "youtubeUrl": "https://youtu.be/RynoW0e9I7U",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/reverse-array-using-recursion-and-while-loop/",
            "articleTitle": "Python Program to Reverse Array Using Recursion and While Loop"
          },
          {
            "id": "dsa-20",
            "sectionId": "dsa-sec-1",
            "order": 20,
            "title": "Check if String is palindrome",
            "practiceLabel": "Palindrome String | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/palindrome-string0817/1",
            "youtubeUrl": "https://youtu.be/uWYF8nL5E1A",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/palindrome-string-recursive-iterative-solution/",
            "articleTitle": "Palindrome String | Recursive & Iterative Python Solutions"
          },
          {
            "id": "dsa-21",
            "sectionId": "dsa-sec-1",
            "order": 21,
            "title": "Fibonacci Series",
            "practiceLabel": "Fibonacci Number - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/fibonacci-number/description/",
            "youtubeUrl": "https://youtu.be/33UUd-rkN9M",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/fibonacci-number/",
            "articleTitle": "Fibonacci Number | Recursive Python Solution"
          }
        ]
      },
      {
        "id": "dsa-sec-1-sub-4",
        "title": "1.4 Hashing",
        "problems": [
          {
            "id": "dsa-22",
            "sectionId": "dsa-sec-1",
            "order": 22,
            "title": "[Pre Requirement] How to store frequency",
            "practiceLabel": "Theory [Watch the Video]",
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/Ocd_uHpsQyg",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-23",
            "sectionId": "dsa-sec-1",
            "order": 23,
            "title": "Learn basics of hashing",
            "practiceLabel": "Theory [Watch the Video]",
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/0IE5T63qEHg",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-24",
            "sectionId": "dsa-sec-1",
            "order": 24,
            "title": "Find the Frequency",
            "practiceLabel": "Find the Frequency | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/find-the-frequency/1",
            "youtubeUrl": null,
            "youtubeNote": "(Do on your own)",
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-25",
            "sectionId": "dsa-sec-1",
            "order": 25,
            "title": "Count Frequency in a range",
            "practiceLabel": "Frequencies of Limited Range Array Elements | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/frequency-of-array-elements-1587115620/0",
            "youtubeUrl": null,
            "youtubeNote": "(Do on your own)",
            "articleUrl": null,
            "articleTitle": null
          }
        ]
      }
    ]
  },
  {
    "id": "dsa-sec-2",
    "number": 2,
    "title": "2. Different types of Sorting",
    "subsections": [
      {
        "id": "dsa-sec-2-sub-1",
        "title": "2. Different types of Sorting",
        "problems": [
          {
            "id": "dsa-26",
            "sectionId": "dsa-sec-2",
            "order": 26,
            "title": "Selection Sort",
            "practiceLabel": "Selection Sort | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/selection-sort/1",
            "youtubeUrl": "https://youtu.be/X8pZMsEIvJk",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/python-program-for-selection-sort-algorithm/",
            "articleTitle": "Python Program for Selection Sort Algorithm"
          },
          {
            "id": "dsa-27",
            "sectionId": "dsa-sec-2",
            "order": 27,
            "title": "Bubble Sort",
            "practiceLabel": "Bubble Sort | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/bubble-sort/1",
            "youtubeUrl": "https://youtu.be/M6Vg8SmGMA8",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/bubble-sort-algorithm-in-python/",
            "articleTitle": "Bubble Sort Algorithm in Python | Explained in Depth"
          },
          {
            "id": "dsa-28",
            "sectionId": "dsa-sec-2",
            "order": 28,
            "title": "Insertion Sort",
            "practiceLabel": "Insertion Sort | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/insertion-sort/0",
            "youtubeUrl": "https://youtu.be/-CI6Lhv1fOw",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/insertion-sort-algorithm-explained-in-python/",
            "articleTitle": "Insertion Sort Algorithm | Explained in Python"
          },
          {
            "id": "dsa-29",
            "sectionId": "dsa-sec-2",
            "order": 29,
            "title": "Merge Sort",
            "practiceLabel": "Merge Sort | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/merge-sort/1",
            "youtubeUrl": "https://youtu.be/ZDCoxXeksWM",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/merge-sort-algorithm-in-python/",
            "articleTitle": "Merge Sort Algorithm in Python | Explained"
          },
          {
            "id": "dsa-30",
            "sectionId": "dsa-sec-2",
            "order": 30,
            "title": "Quick Sort",
            "practiceLabel": "Quick Sort | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/quick-sort/1",
            "youtubeUrl": "https://youtu.be/77tOJ3kVeS0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/quick-sort-in-python/",
            "articleTitle": "Quick Sort Algorithm in Python | Explained"
          },
          {
            "id": "dsa-31",
            "sectionId": "dsa-sec-2",
            "order": 31,
            "title": "Recursive Bubble Sort",
            "practiceLabel": "Bubble Sort | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/bubble-sort/1",
            "youtubeUrl": null,
            "youtubeNote": "(Do on your own)",
            "articleUrl": "https://codeanddebug.in/blog/recursive-bubble-sort/",
            "articleTitle": "Recursive Bubble Sort in Python"
          },
          {
            "id": "dsa-32",
            "sectionId": "dsa-sec-2",
            "order": 32,
            "title": "Recursive Insertion Sort",
            "practiceLabel": "Insertion Sort | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/insertion-sort/1",
            "youtubeUrl": null,
            "youtubeNote": "(Do on your own)",
            "articleUrl": "https://codeanddebug.in/blog/recursive-insertion-sort/",
            "articleTitle": "Recursive Insertion Sort in Python"
          }
        ]
      }
    ]
  },
  {
    "id": "dsa-sec-3",
    "number": 3,
    "title": "3. Problems on Arrays",
    "subsections": [
      {
        "id": "dsa-sec-3-sub-1",
        "title": "3.1 EASY",
        "problems": [
          {
            "id": "dsa-33",
            "sectionId": "dsa-sec-3",
            "order": 33,
            "title": "Largest Element in an Array",
            "practiceLabel": "Largest Element in Array | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/largest-element-in-array4009/0",
            "youtubeUrl": "https://youtu.be/H52p90uVUGA",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/find-the-largest-element-in-an-array/",
            "articleTitle": "Find the Largest Element in an Array (Brute Force & Optimal Solutions) | Step-by-Step with Images"
          },
          {
            "id": "dsa-34",
            "sectionId": "dsa-sec-3",
            "order": 34,
            "title": "Second Largest Element in an Array without sorting",
            "practiceLabel": "Second Largest Number - Naukri Code 360",
            "practiceUrl": "https://www.naukri.com/code360/problems/ninja-and-the-second-order-elements_6581960",
            "youtubeUrl": "https://youtu.be/Z6TwNJJ9OoQ",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/find-second-largest-and-second-smallest-element-in-an-array/",
            "articleTitle": "Find the second largest and second smallest element in an Array | Explained"
          },
          {
            "id": "dsa-35",
            "sectionId": "dsa-sec-3",
            "order": 35,
            "title": "Check if the array is sorted",
            "practiceLabel": "Check if array is sorted | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/check-if-an-array-is-sorted0701/1",
            "youtubeUrl": "https://youtu.be/_T4Tr2Y6yd4",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/check-if-array-is-sorted/",
            "articleTitle": "Check if array is sorted | Explained using Python Code"
          },
          {
            "id": "dsa-36",
            "sectionId": "dsa-sec-3",
            "order": 36,
            "title": "Remove duplicates from Sorted array",
            "practiceLabel": "Remove Duplicates from Sorted Array - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/remove-duplicates-from-sorted-array/description/",
            "youtubeUrl": "https://youtu.be/a2gP9uYrpQo",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/remove-duplicates-from-sorted-array-leetcode-26/",
            "articleTitle": "Remove duplicates from Sorted array \u2013 Leetcode 26"
          },
          {
            "id": "dsa-37",
            "sectionId": "dsa-sec-3",
            "order": 37,
            "title": "Right Rotate an array by one place",
            "practiceLabel": "Theory [Watch the Video]",
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/_EHlC6xhhE0",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-38",
            "sectionId": "dsa-sec-3",
            "order": 38,
            "title": "Right rotate an array by K places",
            "practiceLabel": "Rotate Array - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/rotate-array/description/",
            "youtubeUrl": "https://youtu.be/HRzQK5TkrZM",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/rotate-an-array-by-k-places/",
            "articleTitle": "Right Rotate an Array by K places | Explained with Examples"
          },
          {
            "id": "dsa-39",
            "sectionId": "dsa-sec-3",
            "order": 39,
            "title": "Move Zeros to end",
            "practiceLabel": "Move Zeroes - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/move-zeroes/description/",
            "youtubeUrl": "https://youtu.be/GtssSuFh_Ek",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/move-zeroes-leetcode-283/",
            "articleTitle": "Move Zeroes | Leetcode 283 | Explained"
          },
          {
            "id": "dsa-40",
            "sectionId": "dsa-sec-3",
            "order": 40,
            "title": "Linear Search",
            "practiceLabel": "Array Search | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/search-an-element-in-an-array-1587115621/1",
            "youtubeUrl": "https://youtu.be/mjjj1UK0Z1E",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/linear-search-in-python/",
            "articleTitle": "Linear Search | Explained in Python"
          },
          {
            "id": "dsa-41",
            "sectionId": "dsa-sec-3",
            "order": 41,
            "title": "Merge 2 sorted Arrays",
            "practiceLabel": "Union of Two Sorted Arrays | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/union-of-two-sorted-arrays-1587115621/1",
            "youtubeUrl": "https://youtu.be/d9Rpk0j9ofs",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/union-of-2-sorted-with-duplicates/",
            "articleTitle": "Union of 2 Sorted with Duplicates | Explained with Images"
          },
          {
            "id": "dsa-42",
            "sectionId": "dsa-sec-3",
            "order": 42,
            "title": "Find missing number in an array",
            "practiceLabel": "Missing Number - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/missing-number/description/",
            "youtubeUrl": "https://youtu.be/Zo1d2EqX45U",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/find-the-missing-number/",
            "articleTitle": "Missing Number | Leetcode 268 | Explained"
          },
          {
            "id": "dsa-43",
            "sectionId": "dsa-sec-3",
            "order": 43,
            "title": "Maximum Consecutive Ones",
            "practiceLabel": "Max Consecutive Ones - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/max-consecutive-ones/description/",
            "youtubeUrl": "https://youtu.be/1QLnjtdEl9Y",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/maximum-consecutive-ones/",
            "articleTitle": "Maximum Consecutive Ones | Leetcode 485 | Explained with Images"
          }
        ]
      },
      {
        "id": "dsa-sec-3-sub-2",
        "title": "3.2 MEDIUM",
        "problems": [
          {
            "id": "dsa-44",
            "sectionId": "dsa-sec-3",
            "order": 44,
            "title": "2Sum Problem",
            "practiceLabel": "Two Sum - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/two-sum/description/",
            "youtubeUrl": "https://youtu.be/EX2tR_cgCz4",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/two-sum-leetcode-1/",
            "articleTitle": "https://codeanddebug.in/blog/two-sum-leetcode-1/"
          },
          {
            "id": "dsa-45",
            "sectionId": "dsa-sec-3",
            "order": 45,
            "title": "Kadane's Algorithm, maximum subarray sum",
            "practiceLabel": "Maximum Subarray - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/maximum-subarray/description/",
            "youtubeUrl": "https://youtu.be/o3luQXt08W8",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/maximum-subarray-kadanes-algorithm/",
            "articleTitle": "https://codeanddebug.in/blog/maximum-subarray-kadanes-algorithm/"
          },
          {
            "id": "dsa-46",
            "sectionId": "dsa-sec-3",
            "order": 46,
            "title": "Stock Buy and Sell",
            "practiceLabel": "Best Time to Buy and Sell Stock - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/description/",
            "youtubeUrl": "https://youtu.be/tGrDqGxWsmc",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/best-time-to-buy-and-sell-stock/",
            "articleTitle": "Best Time to Buy and Sell Stock | Leetcode 121 | Explained with Images"
          },
          {
            "id": "dsa-47",
            "sectionId": "dsa-sec-3",
            "order": 47,
            "title": "Rearrange the array in alternating positive and negative items",
            "practiceLabel": "Rearrange Array Elements by Sign - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/rearrange-array-elements-by-sign/description/",
            "youtubeUrl": "https://youtu.be/xFm1Tgc-HTI",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/rearrange-array-elements-by-sign/",
            "articleTitle": "Rearrange Array Elements by Sign | Leetcode 2149"
          },
          {
            "id": "dsa-48",
            "sectionId": "dsa-sec-3",
            "order": 48,
            "title": "Longest Consecutive Sequence in an Array",
            "practiceLabel": "Longest Consecutive Sequence - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/longest-consecutive-sequence/description/",
            "youtubeUrl": "https://youtu.be/OO2FsBeFcEs",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/longest-consecutive-sequence/",
            "articleTitle": "Longest Consecutive Sequence | Leetcode 128"
          },
          {
            "id": "dsa-49",
            "sectionId": "dsa-sec-3",
            "order": 49,
            "title": "Learn 2D Matrix [Check video]",
            "practiceLabel": "Theory [Watch the Video]",
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/sfVzamPfIrw",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-50",
            "sectionId": "dsa-sec-3",
            "order": 50,
            "title": "Set Matrix Zeros",
            "practiceLabel": "Set Matrix Zeroes - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/set-matrix-zeroes/description/",
            "youtubeUrl": "https://youtu.be/_RMrP1NBftA",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/set-matrix-zeros/",
            "articleTitle": "Set Matrix Zeroes | Leetcode 73 | Explained"
          },
          {
            "id": "dsa-51",
            "sectionId": "dsa-sec-3",
            "order": 51,
            "title": "Rotate Matrix by 90 degrees",
            "practiceLabel": "Rotate Image - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/rotate-image/description/",
            "youtubeUrl": "https://youtu.be/w9ofZwey57M",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/rotate-image/",
            "articleTitle": "Rotate Image | Leetcode 48 | Explained with Images"
          },
          {
            "id": "dsa-52",
            "sectionId": "dsa-sec-3",
            "order": 52,
            "title": "Print the matrix in spiral manner",
            "practiceLabel": "Spiral Matrix - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/spiral-matrix/description/",
            "youtubeUrl": "https://youtu.be/FHnZAvZN-Co",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/spiral-matrix-leetcode-54/",
            "articleTitle": "Spiral Matrix | Leetcode 54 | Explained in Python"
          }
        ]
      },
      {
        "id": "dsa-sec-3-sub-3",
        "title": "3.3 HARD",
        "problems": [
          {
            "id": "dsa-53",
            "sectionId": "dsa-sec-3",
            "order": 53,
            "title": "3-Sum Problem",
            "practiceLabel": "3Sum - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/3sum/description/",
            "youtubeUrl": "https://youtu.be/Euky4JTEK0I",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/3sum-leetcode-15/",
            "articleTitle": "3Sum | Leetcode 15 | Explained in Python"
          },
          {
            "id": "dsa-54",
            "sectionId": "dsa-sec-3",
            "order": 54,
            "title": "4-Sum Problem",
            "practiceLabel": "4Sum - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/4sum/description/",
            "youtubeUrl": "https://youtu.be/8DwLOo5AOR8",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/4sum-leetcode-18/",
            "articleTitle": "4Sum | Leetcode 18 | Explained in Python"
          }
        ]
      }
    ]
  },
  {
    "id": "dsa-sec-4",
    "number": 4,
    "title": "4. Binary Search",
    "subsections": [
      {
        "id": "dsa-sec-4-sub-1",
        "title": "4.1 Binary Search on simple 1D Arrays",
        "problems": [
          {
            "id": "dsa-55",
            "sectionId": "dsa-sec-4",
            "order": 55,
            "title": "Binary Search to find X in sorted array",
            "practiceLabel": "Binary Search - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/binary-search/description/",
            "youtubeUrl": "https://youtu.be/fM4Yat0dERo",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/binary-search-leetcode-704/",
            "articleTitle": "Binary Search | Leetcode 704 | Explained in Python"
          },
          {
            "id": "dsa-56",
            "sectionId": "dsa-sec-4",
            "order": 56,
            "title": "Implement Lower Bound",
            "practiceLabel": "Floor in a Sorted Array | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/floor-in-a-sorted-array-1587115620/1",
            "youtubeUrl": "https://youtu.be/FfTbMO4o9OI",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/implement-lower-bound/",
            "articleTitle": "Implement Lower Bound | Floor in a Sorted Array (GFG)"
          },
          {
            "id": "dsa-57",
            "sectionId": "dsa-sec-4",
            "order": 57,
            "title": "Implement Upper Bound",
            "practiceLabel": "Implement Upper Bound - Naukri Code 360",
            "practiceUrl": "https://www.naukri.com/code360/problems/implement-upper-bound_8165383",
            "youtubeUrl": "https://youtu.be/FfTbMO4o9OI",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/implement-upper-bound/",
            "articleTitle": "Implement Upper Bound"
          },
          {
            "id": "dsa-58",
            "sectionId": "dsa-sec-4",
            "order": 58,
            "title": "Search Insert Position",
            "practiceLabel": "Search Insert Position - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/search-insert-position/description/",
            "youtubeUrl": "https://youtu.be/MhsEFYyImPs",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/search-insert-position-leetcode-35/",
            "articleTitle": "Search Insert Position | Leetcode 35 | Explained in Python"
          },
          {
            "id": "dsa-59",
            "sectionId": "dsa-sec-4",
            "order": 59,
            "title": "Floor/Ceil in Sorted Array",
            "practiceLabel": "Ceil The Floor - Naukri Code 360",
            "practiceUrl": "https://www.naukri.com/code360/problems/ceiling-in-a-sorted-array_1825401",
            "youtubeUrl": "https://youtu.be/W1ombWDEPJg",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/ceil-the-floor/",
            "articleTitle": "Ceil The Floor | Binary Search Implementation"
          },
          {
            "id": "dsa-60",
            "sectionId": "dsa-sec-4",
            "order": 60,
            "title": "Find the first or last occurrence of a given number in a sorted array",
            "practiceLabel": "Find First and Last Position of Element in Sorted Array - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/description/",
            "youtubeUrl": "https://youtu.be/ViotQxoHip4",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/find-first-and-last-position-of-element-in-sorted-array/",
            "articleTitle": "Find First and Last Position of Element in Sorted Array | Leetcode 34 | Optimal Binary Search"
          },
          {
            "id": "dsa-61",
            "sectionId": "dsa-sec-4",
            "order": 61,
            "title": "Count occurrences of a number in a sorted array with duplicates",
            "practiceLabel": "Number of occurrence | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/number-of-occurrence2259/1",
            "youtubeUrl": "https://youtu.be/Hs49-Lws_XM",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/count-occurrences-of-a-number-in-a-sorted-array-with-duplicates/",
            "articleTitle": "Count occurrences of a number in a sorted array with duplicates | Optimal Binary Search"
          },
          {
            "id": "dsa-62",
            "sectionId": "dsa-sec-4",
            "order": 62,
            "title": "Search in Rotated Sorted Array I",
            "practiceLabel": "Search in Rotated Sorted Array - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/search-in-rotated-sorted-array/description/",
            "youtubeUrl": "https://youtu.be/46kRvrls5xM",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/search-in-rotated-sorted-array/",
            "articleTitle": "Search in Rotated Sorted Array | Leetcode 33 | Optimal Binary Search"
          },
          {
            "id": "dsa-63",
            "sectionId": "dsa-sec-4",
            "order": 63,
            "title": "Search in Rotated Sorted Array II",
            "practiceLabel": "Search in Rotated Sorted Array II - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/description/",
            "youtubeUrl": "https://youtu.be/oVcBXszcpYs",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/search-in-rotated-sorted-array-2/",
            "articleTitle": "Search in Rotated Sorted Array II | Leetcode 81 | Optimal Binary Search"
          },
          {
            "id": "dsa-64",
            "sectionId": "dsa-sec-4",
            "order": 64,
            "title": "Find minimum in Rotated Sorted Array",
            "practiceLabel": "Find Minimum in Rotated Sorted Array - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/description/",
            "youtubeUrl": "https://youtu.be/_B2JakopXLc",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/find-minimum-in-rotated-sorted-array/",
            "articleTitle": "Find Minimum in Rotated Sorted Array | Leetcode 153 | Optimal Binary Search"
          }
        ]
      }
    ]
  },
  {
    "id": "dsa-sec-5",
    "number": 5,
    "title": "5. Strings (please do at last) (it might contain other patterns thats why)",
    "subsections": [
      {
        "id": "dsa-sec-5-sub-1",
        "title": "5.1 EASY",
        "problems": [
          {
            "id": "dsa-65",
            "sectionId": "dsa-sec-5",
            "order": 65,
            "title": "Remove outermost Paranthesis",
            "practiceLabel": "Remove Outermost Parentheses - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/remove-outermost-parentheses/description/",
            "youtubeUrl": "https://youtu.be/yjso9jkYPbs",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/remove-outermost-parentheses/",
            "articleTitle": "Remove Outermost Parentheses | Leetcode 1021 | Stack Depth Counting Solution"
          },
          {
            "id": "dsa-66",
            "sectionId": "dsa-sec-5",
            "order": 66,
            "title": "Reverse words in a given string",
            "practiceLabel": "Reverse Words in a String - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/reverse-words-in-a-string/description/",
            "youtubeUrl": "https://youtu.be/EBd-u0ehi98",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/reverse-words-in-a-string/",
            "articleTitle": "Reverse Words in a String | Leetcode 151 | Split and Reverse Approach"
          },
          {
            "id": "dsa-67",
            "sectionId": "dsa-sec-5",
            "order": 67,
            "title": "Largest odd number in a string",
            "practiceLabel": "Largest Odd Number in String - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/largest-odd-number-in-string/description/",
            "youtubeUrl": "https://youtu.be/kOiapvrtjo0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/largest-odd-number-in-string/",
            "articleTitle": "Largest Odd Number in String | Leetcode 1903 | Step-by-Step Solution Explained"
          },
          {
            "id": "dsa-68",
            "sectionId": "dsa-sec-5",
            "order": 68,
            "title": "Longest Common Prefix",
            "practiceLabel": "Longest Common Prefix - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/longest-common-prefix/description/",
            "youtubeUrl": "https://youtu.be/2iY7YYLNLAA",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/longest-common-prefix/",
            "articleTitle": "Longest Common Prefix | Leetcode 14 | Optimal Solution Explained"
          },
          {
            "id": "dsa-69",
            "sectionId": "dsa-sec-5",
            "order": 69,
            "title": "Isomorphic String",
            "practiceLabel": "Isomorphic Strings - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/isomorphic-strings/description/",
            "youtubeUrl": "https://youtu.be/cX9vCdjWyBo",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/isomorphic-strings/",
            "articleTitle": "Isomorphic Strings | Leetcode 205 | Optimal Hash Map Solution"
          },
          {
            "id": "dsa-70",
            "sectionId": "dsa-sec-5",
            "order": 70,
            "title": "Check whether one string is a rotation of another",
            "practiceLabel": "Rotate String - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/rotate-string/description/",
            "youtubeUrl": "https://youtu.be/PrSGLUfmLh0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/rotate-string/",
            "articleTitle": "Rotate String | Leetcode 796 | Optimal Substring Search Solution"
          },
          {
            "id": "dsa-71",
            "sectionId": "dsa-sec-5",
            "order": 71,
            "title": "Check if two strings are anagram of each other",
            "practiceLabel": "Valid Anagram - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/valid-anagram/description/",
            "youtubeUrl": "https://youtu.be/EnrE4tnmYZo",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/valid-anagram/",
            "articleTitle": "Valid Anagram | Leetcode 242 | Optimal Hash Map Solution"
          }
        ]
      },
      {
        "id": "dsa-sec-5-sub-2",
        "title": "5.2 MEDIUM",
        "problems": [
          {
            "id": "dsa-72",
            "sectionId": "dsa-sec-5",
            "order": 72,
            "title": "Sort Characters by frequency",
            "practiceLabel": "Sort Characters By Frequency - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/sort-characters-by-frequency/description/",
            "youtubeUrl": "https://youtu.be/pyOb7lwnA7M",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/sort-characters-by-frequency/",
            "articleTitle": "Sort Characters By Frequency | Leetcode 451 | Hash Map + Sorting Solution"
          },
          {
            "id": "dsa-73",
            "sectionId": "dsa-sec-5",
            "order": 73,
            "title": "Maximum Nesting Depth of Paranthesis",
            "practiceLabel": "Maximum Nesting Depth of the Parentheses - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/description/",
            "youtubeUrl": "https://youtu.be/5XgWK4Dj9UY",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/maximum-nesting-depth-of-the-parentheses/",
            "articleTitle": "Maximum Nesting Depth of the Parentheses | Leetcode 1614 | Depth Counting Solution"
          },
          {
            "id": "dsa-74",
            "sectionId": "dsa-sec-5",
            "order": 74,
            "title": "Roman Number to Integer and vice versa",
            "practiceLabel": "Roman to Integer - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/roman-to-integer/description/",
            "youtubeUrl": "https://youtu.be/1a7aYSZtCaY",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/roman-to-integer/",
            "articleTitle": "Roman to Integer | Leetcode 13 | Mapping and Subtraction Rule Solution"
          }
        ]
      }
    ]
  },
  {
    "id": "dsa-sec-6",
    "number": 6,
    "title": "6. Linked List (Single LL, Double LL)",
    "subsections": [
      {
        "id": "dsa-sec-6-sub-1",
        "title": "6.1 Learn Singly Linked List",
        "problems": [
          {
            "id": "dsa-75",
            "sectionId": "dsa-sec-6",
            "order": 75,
            "title": "Introduction to LinkedList",
            "practiceLabel": "Introduction to Linked List | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/introduction-to-linked-list/1",
            "youtubeUrl": "https://youtu.be/-tlWxkCuEM0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/understanding-singly-linked-list-in-python/",
            "articleTitle": "Understanding Singly Linked List in Python | Complete Explanation and Implementation Guide"
          },
          {
            "id": "dsa-76",
            "sectionId": "dsa-sec-6",
            "order": 76,
            "title": "Inserting a node in LinkedList",
            "practiceLabel": "Linked List Insertion | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/linked-list-insertion-1587115620/0",
            "youtubeUrl": "https://youtu.be/n7w9U7w8jJE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/understanding-singly-linked-list-in-python/",
            "articleTitle": "Understanding Singly Linked List in Python | Complete Explanation and Implementation Guide"
          },
          {
            "id": "dsa-77",
            "sectionId": "dsa-sec-6",
            "order": 77,
            "title": "Deleting a node in LinkedList",
            "practiceLabel": "Delete Node in a Linked List - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/delete-node-in-a-linked-list/description/",
            "youtubeUrl": "https://youtu.be/n7w9U7w8jJE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/understanding-singly-linked-list-in-python/",
            "articleTitle": "Understanding Singly Linked List in Python | Complete Explanation and Implementation Guide"
          },
          {
            "id": "dsa-78",
            "sectionId": "dsa-sec-6",
            "order": 78,
            "title": "Find the length of the linkedlist",
            "practiceLabel": "Count nodes of linked list | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/count-nodes-of-linked-list/0",
            "youtubeUrl": "https://youtu.be/n7w9U7w8jJE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/understanding-singly-linked-list-in-python/",
            "articleTitle": "Understanding Singly Linked List in Python | Complete Explanation and Implementation Guide"
          },
          {
            "id": "dsa-79",
            "sectionId": "dsa-sec-6",
            "order": 79,
            "title": "Search an element in the LL",
            "practiceLabel": "Search in Linked List | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/search-in-linked-list-1664434326/1",
            "youtubeUrl": "https://youtu.be/n7w9U7w8jJE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/understanding-singly-linked-list-in-python/",
            "articleTitle": "Understanding Singly Linked List in Python | Complete Explanation and Implementation Guide"
          },
          {
            "id": "dsa-80",
            "sectionId": "dsa-sec-6",
            "order": 80,
            "title": "Design Linked List",
            "practiceLabel": "Design Linked List - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/design-linked-list/description/",
            "youtubeUrl": "https://youtu.be/n7w9U7w8jJE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/design-linked-list-leetcode-707/",
            "articleTitle": "Design Linked List | Leetcode 707 | Explained in Python"
          }
        ]
      },
      {
        "id": "dsa-sec-6-sub-2",
        "title": "6.2 Learn Doubly Linked List",
        "problems": [
          {
            "id": "dsa-81",
            "sectionId": "dsa-sec-6",
            "order": 81,
            "title": "Introduction to DLL",
            "practiceLabel": "Introduction to Doubly Linked List | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/introduction-to-doubly-linked-list/1",
            "youtubeUrl": "https://youtu.be/wiMmDsFHna8",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-82",
            "sectionId": "dsa-sec-6",
            "order": 82,
            "title": "Insert a node in DLL",
            "practiceLabel": "Doubly linked list Insertion at given position | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/insert-a-node-in-doubly-linked-list/1",
            "youtubeUrl": "https://youtu.be/41q73CppGnc",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/understanding-doubly-linked-lists-complete-guide-with-real-life-examples/",
            "articleTitle": "Understanding Doubly Linked Lists: Complete Guide with Real-Life Examples"
          },
          {
            "id": "dsa-83",
            "sectionId": "dsa-sec-6",
            "order": 83,
            "title": "Delete a node in DLL",
            "practiceLabel": "Delete node in Doubly Linked List | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/delete-node-in-doubly-linked-list/1",
            "youtubeUrl": "https://youtu.be/41q73CppGnc",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/understanding-doubly-linked-lists-complete-guide-with-real-life-examples/",
            "articleTitle": "Understanding Doubly Linked Lists: Complete Guide with Real-Life Examples"
          },
          {
            "id": "dsa-84",
            "sectionId": "dsa-sec-6",
            "order": 84,
            "title": "Reverse a DLL",
            "practiceLabel": "Reverse a Doubly Linked List | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/reverse-a-doubly-linked-list/1",
            "youtubeUrl": "https://youtu.be/G1Q1YQ6YbDA",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/reverse-a-doubly-linked-list/",
            "articleTitle": "Reverse a Doubly Linked List | GFG Practice | Iterative Solution"
          }
        ]
      },
      {
        "id": "dsa-sec-6-sub-3",
        "title": "6.3 Medium problems of SLL",
        "problems": [
          {
            "id": "dsa-85",
            "sectionId": "dsa-sec-6",
            "order": 85,
            "title": "Middle of a LinkedList [TortoiseHare Method]",
            "practiceLabel": "Middle of the Linked List - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/middle-of-the-linked-list/description/",
            "youtubeUrl": "https://youtu.be/7YEZjO03JwA",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/middle-of-the-linked-list-leetcode-876/",
            "articleTitle": "Middle of the Linked List | Leetcode 876 | Tortoise Hare Approach"
          },
          {
            "id": "dsa-86",
            "sectionId": "dsa-sec-6",
            "order": 86,
            "title": "Reverse a LinkedList [Iterative]",
            "practiceLabel": "Reverse Linked List - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/reverse-linked-list/description/",
            "youtubeUrl": "https://youtu.be/8DJwQV3fjuI",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/reverse-linked-list-leetcode-206/",
            "articleTitle": "Reverse Linked List | Leetcode 206 | Iterative vs Recursive Solution"
          },
          {
            "id": "dsa-87",
            "sectionId": "dsa-sec-6",
            "order": 87,
            "title": "Detect a loop in LL",
            "practiceLabel": "Linked List Cycle - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/linked-list-cycle/description/",
            "youtubeUrl": "https://youtu.be/2MlUoKhIjA0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/linked-list-cycle-leetcode-141/",
            "articleTitle": "Linked List Cycle | Leetcode 141 | Floyd's Cycle Detection"
          },
          {
            "id": "dsa-88",
            "sectionId": "dsa-sec-6",
            "order": 88,
            "title": "Find the starting point in LL",
            "practiceLabel": "Linked List Cycle II - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/linked-list-cycle-ii/description/",
            "youtubeUrl": "https://youtu.be/8qlar5RrRic",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/linked-list-cycle-ii-leetcode-142/",
            "articleTitle": "Linked List Cycle II | Leetcode 142 | Complete Guide with 2 Different Solutions"
          },
          {
            "id": "dsa-89",
            "sectionId": "dsa-sec-6",
            "order": 89,
            "title": "Length of Loop in LL",
            "practiceLabel": "Find length of Loop | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/find-length-of-loop/1",
            "youtubeUrl": "https://youtu.be/cCaLT3un9VE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/find-length-of-loop/",
            "articleTitle": "Find length of Loop | Complete Guide with 2 Different Solutions"
          },
          {
            "id": "dsa-90",
            "sectionId": "dsa-sec-6",
            "order": 90,
            "title": "Segrregate odd and even nodes in LL",
            "practiceLabel": "Odd Even Linked List - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/odd-even-linked-list/description/",
            "youtubeUrl": "https://youtu.be/DFNPTtevXso",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/odd-even-linked-list-leetcode-328/",
            "articleTitle": "Odd Even Linked List | Leetcode 328 | Brute to Optimal Solution"
          },
          {
            "id": "dsa-91",
            "sectionId": "dsa-sec-6",
            "order": 91,
            "title": "Remove Nth node from the back of the LL",
            "practiceLabel": "Remove Nth Node From End of List - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/description/",
            "youtubeUrl": "https://youtu.be/L7_0FCrajUA",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/remove-nth-node-from-end-of-list-leetcode-19/",
            "articleTitle": "Remove Nth Node From End of List | Leetcode 19"
          }
        ]
      },
      {
        "id": "dsa-sec-6-sub-4",
        "title": "6.4 Medium problems of DLL",
        "problems": [
          {
            "id": "dsa-92",
            "sectionId": "dsa-sec-6",
            "order": 92,
            "title": "Delete all occurrences of a key in DLL",
            "practiceLabel": "Delete all occurrences of a given key in a doubly linked list | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/delete-all-occurrences-of-a-given-key-in-a-doubly-linked-list/1",
            "youtubeUrl": "https://youtu.be/apupPCFcwi4",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/delete-all-occurrences-of-a-given-key-in-a-doubly-linked-list/",
            "articleTitle": "Delete all occurrences of a given key in a doubly linked list | GFG Practice"
          },
          {
            "id": "dsa-93",
            "sectionId": "dsa-sec-6",
            "order": 93,
            "title": "Find pairs with given sum in DLL",
            "practiceLabel": "Find pairs with given sum in doubly linked list | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/find-pairs-with-given-sum-in-doubly-linked-list/1",
            "youtubeUrl": "https://youtu.be/nnjpFriAgao",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/find-pairs-with-given-sum-in-doubly-linked-list/",
            "articleTitle": "Find pairs with given sum in doubly linked list | GFG Practice | Optimal Solution"
          },
          {
            "id": "dsa-94",
            "sectionId": "dsa-sec-6",
            "order": 94,
            "title": "Remove duplicates from sorted DLL",
            "practiceLabel": "Remove duplicates from a sorted doubly linked list | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/remove-duplicates-from-a-sorted-doubly-linked-list/1",
            "youtubeUrl": "https://youtu.be/6_4eJ-X8FEU",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/remove-duplicates-from-a-sorted-doubly-linked-list/",
            "articleTitle": "Remove duplicates from a sorted doubly linked list | GFG Practice | Optimal Solution"
          }
        ]
      }
    ]
  },
  {
    "id": "dsa-sec-7",
    "number": 7,
    "title": "7. Bit Manipulation",
    "subsections": [
      {
        "id": "dsa-sec-7-sub-1",
        "title": "7.1 Learning Bit Manipulation",
        "problems": [
          {
            "id": "dsa-95",
            "sectionId": "dsa-sec-7",
            "order": 95,
            "title": "Introduction to Bit Manipulation",
            "practiceLabel": "Bit Manipulation | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/bit-manipulation-1666686020/1",
            "youtubeUrl": "https://youtu.be/ZwWRAmdGoHo",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/bit-manipulation-introduction/",
            "articleTitle": "Mastering Bit Manipulation: Swap Two Numbers Without Temporary Variable and Check if Kth Bit is Set"
          },
          {
            "id": "dsa-96",
            "sectionId": "dsa-sec-7",
            "order": 96,
            "title": "Check if the i-th bit is set or not",
            "practiceLabel": "Check whether K-th bit is set or not | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/check-whether-k-th-bit-is-set-or-not-1587115620/1",
            "youtubeUrl": "https://youtu.be/RPXY-k9DSnE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/bit-manipulation-introduction/",
            "articleTitle": "Mastering Bit Manipulation: Swap Two Numbers Without Temporary Variable and Check if Kth Bit is Set"
          },
          {
            "id": "dsa-97",
            "sectionId": "dsa-sec-7",
            "order": 97,
            "title": "Check if a number is odd or not",
            "practiceLabel": "Odd or Even | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/odd-or-even3618/1",
            "youtubeUrl": "https://youtu.be/RPXY-k9DSnE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/bit-manipulation-introduction/",
            "articleTitle": "Mastering Bit Manipulation: Swap Two Numbers Without Temporary Variable and Check if Kth Bit is Set"
          },
          {
            "id": "dsa-98",
            "sectionId": "dsa-sec-7",
            "order": 98,
            "title": "Check if a number is power of 2 or not",
            "practiceLabel": "Power of Two - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/power-of-two/description/",
            "youtubeUrl": "https://youtu.be/RPXY-k9DSnE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/bit-manipulation-introduction/",
            "articleTitle": "Mastering Bit Manipulation: Swap Two Numbers Without Temporary Variable and Check if Kth Bit is Set"
          },
          {
            "id": "dsa-99",
            "sectionId": "dsa-sec-7",
            "order": 99,
            "title": "Count the number of set bits",
            "practiceLabel": "Count total set bits | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/count-total-set-bits-1587115620/1",
            "youtubeUrl": "https://youtu.be/RPXY-k9DSnE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/bit-manipulation-introduction/",
            "articleTitle": "Mastering Bit Manipulation: Swap Two Numbers Without Temporary Variable and Check if Kth Bit is Set"
          },
          {
            "id": "dsa-100",
            "sectionId": "dsa-sec-7",
            "order": 100,
            "title": "Set/Unset the rightmost unset bit",
            "practiceLabel": "Set the rightmost unset bit | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/set-the-rightmost-unset-bit4436/1",
            "youtubeUrl": "https://youtu.be/RPXY-k9DSnE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/bit-manipulation-introduction/",
            "articleTitle": "Mastering Bit Manipulation: Swap Two Numbers Without Temporary Variable and Check if Kth Bit is Set"
          },
          {
            "id": "dsa-101",
            "sectionId": "dsa-sec-7",
            "order": 101,
            "title": "Swap two numbers",
            "practiceLabel": "Swap two numbers | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/swap-two-numbers3844/1",
            "youtubeUrl": "https://youtu.be/RPXY-k9DSnE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/bit-manipulation-introduction/",
            "articleTitle": "Mastering Bit Manipulation: Swap Two Numbers Without Temporary Variable and Check if Kth Bit is Set"
          },
          {
            "id": "dsa-102",
            "sectionId": "dsa-sec-7",
            "order": 102,
            "title": "Divide two integers without using multiplication, division and mod operator",
            "practiceLabel": "Divide Two Integers - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/divide-two-integers/description/",
            "youtubeUrl": "https://youtu.be/RPXY-k9DSnE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/bit-manipulation-introduction/",
            "articleTitle": "Mastering Bit Manipulation: Swap Two Numbers Without Temporary Variable and Check if Kth Bit is Set"
          }
        ]
      },
      {
        "id": "dsa-sec-7-sub-2",
        "title": "7.2 Problems on Bit Manipulation",
        "problems": [
          {
            "id": "dsa-103",
            "sectionId": "dsa-sec-7",
            "order": 103,
            "title": "Count number of bits to be flipped to convert A to B",
            "practiceLabel": "Minimum Bit Flips to Convert Number - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/minimum-bit-flips-to-convert-number/description/",
            "youtubeUrl": "https://youtu.be/F7eooluRQrU",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/minimum-bit-flips-to-convert-number/",
            "articleTitle": "Minimum Bit Flips to Convert Number | Leetcode 2220 | Optimal Solution in Python"
          },
          {
            "id": "dsa-104",
            "sectionId": "dsa-sec-7",
            "order": 104,
            "title": "Find the number that appears odd number of times",
            "practiceLabel": "Single Number - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/single-number/description/",
            "youtubeUrl": "https://youtu.be/K0YpJf2UqN4",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/single-number/",
            "articleTitle": "Single Number | Leetcode 136 | Brute Force and Optimal solution in Python"
          },
          {
            "id": "dsa-105",
            "sectionId": "dsa-sec-7",
            "order": 105,
            "title": "Power Set",
            "practiceLabel": "Subsets - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/subsets/description/",
            "youtubeUrl": "https://youtu.be/Cytbo-kPJ3A",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/generate-all-subsets-using-bit-manipulation-leetcode-78/",
            "articleTitle": "Generate all Subsets using Bit Manipulation | Leetcode 78 | Python Code"
          }
        ]
      }
    ]
  },
  {
    "id": "dsa-sec-8",
    "number": 8,
    "title": "8. Recursion",
    "subsections": [
      {
        "id": "dsa-sec-8-sub-1",
        "title": "8.1 Learn Basic Recursion",
        "problems": [
          {
            "id": "dsa-106",
            "sectionId": "dsa-sec-8",
            "order": 106,
            "title": "Print all subsequences/Power Set",
            "practiceLabel": "Subsets - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/subsets/description/",
            "youtubeUrl": "https://youtu.be/wNp_FS1Sa_c",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/print-all-subsequences/",
            "articleTitle": "Print all subsequences/Power Set: Complete Guide with Backtracking"
          },
          {
            "id": "dsa-107",
            "sectionId": "dsa-sec-8",
            "order": 107,
            "title": "Print all subsequences with Sum = K",
            "practiceLabel": "Find all subsequences with sum equals to K - GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/dsa/find-all-subsequences-with-sum-equals-to-k/",
            "youtubeUrl": "https://youtu.be/Vy_6A0ZSunU",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/print-all-subsequences-with-sum-k/",
            "articleTitle": "Print all subsequences with Sum = K: Complete Guide with Backtracking"
          },
          {
            "id": "dsa-108",
            "sectionId": "dsa-sec-8",
            "order": 108,
            "title": "Check if there exists a subsequence with sum K",
            "practiceLabel": "Check if there exists a subsequence with sum K | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/check-if-there-exists-a-subsequence-with-sum-k/0",
            "youtubeUrl": "https://youtu.be/CwUPDkzpG4A",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/check-if-there-exists-a-subsequence-with-sum-k/",
            "articleTitle": "Check if there exists a subsequence with sum = K | Backtracking Solution in Python"
          },
          {
            "id": "dsa-109",
            "sectionId": "dsa-sec-8",
            "order": 109,
            "title": "Count all subsequences with sum K",
            "practiceLabel": "Perfect Sum Problem | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/perfect-sum-problem5633/1",
            "youtubeUrl": "https://youtu.be/d4LA8I9kxWk",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/count-all-subsequences-with-sum-k/",
            "articleTitle": "Count All Subsequences with Sum = K: Complete Guide with Backtracking"
          }
        ]
      },
      {
        "id": "dsa-sec-8-sub-2",
        "title": "8.2 Generate Subsequences",
        "problems": [
          {
            "id": "dsa-110",
            "sectionId": "dsa-sec-8",
            "order": 110,
            "title": "Generate all binary strings",
            "practiceLabel": "Generate all binary strings | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/generate-all-binary-strings/1",
            "youtubeUrl": "https://youtu.be/PEso38E8hKU",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/generate-all-binary-strings/",
            "articleTitle": "Generate All Binary Strings | Backtracking Approach"
          },
          {
            "id": "dsa-111",
            "sectionId": "dsa-sec-8",
            "order": 111,
            "title": "Generate Paranthesis",
            "practiceLabel": "Generate Parentheses - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/generate-parentheses/",
            "youtubeUrl": "https://youtu.be/8BqjZR-1jdg",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/generate-parentheses/",
            "articleTitle": "Generate Parentheses | Leetcode 22 | Backtracking Approach"
          },
          {
            "id": "dsa-112",
            "sectionId": "dsa-sec-8",
            "order": 112,
            "title": "Learn All Patterns of Subsequences",
            "practiceLabel": "Better String | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/better-string/1",
            "youtubeUrl": null,
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-113",
            "sectionId": "dsa-sec-8",
            "order": 113,
            "title": "Combination Sum",
            "practiceLabel": "Combination Sum - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/combination-sum/description/",
            "youtubeUrl": "https://youtu.be/98-CzNc1O6M",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/combination-sum/",
            "articleTitle": "Combination Sum | Leetcode 39 | Backtracking Approach"
          },
          {
            "id": "dsa-114",
            "sectionId": "dsa-sec-8",
            "order": 114,
            "title": "Combination Sum-II",
            "practiceLabel": "Combination Sum II - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/combination-sum-ii/description/",
            "youtubeUrl": "https://youtu.be/xkO6xL-kfCA",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/combination-sum-ii/",
            "articleTitle": "Combination Sum II | Leetcode 40 | Brute and Optimal Solution"
          },
          {
            "id": "dsa-115",
            "sectionId": "dsa-sec-8",
            "order": 115,
            "title": "Subset Sum-I",
            "practiceLabel": "Subset Sums | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/subset-sums2234/1",
            "youtubeUrl": "https://youtu.be/reJOd6ZjDn8",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/subset-sums/",
            "articleTitle": "Subset Sums | GFG Practice | Brute and Optimal Solution"
          },
          {
            "id": "dsa-116",
            "sectionId": "dsa-sec-8",
            "order": 116,
            "title": "Combination Sum - III",
            "practiceLabel": "Combination Sum III - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/combination-sum-iii/description/",
            "youtubeUrl": "https://youtu.be/hpB5_bKPbw0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/combination-sum-iii/",
            "articleTitle": "Combination Sum III | Leetcode 216 | Optimal Solution in Python"
          },
          {
            "id": "dsa-117",
            "sectionId": "dsa-sec-8",
            "order": 117,
            "title": "Letter Combinations of a Phone number",
            "practiceLabel": "Letter Combinations of a Phone Number - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/description/",
            "youtubeUrl": "https://youtu.be/vINkGJQI9i0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/letter-combinations-of-a-phone-number/",
            "articleTitle": "Letter Combinations of a Phone Number | Leetcode 17 | Optimal Solution in Python"
          }
        ]
      },
      {
        "id": "dsa-sec-8-sub-3",
        "title": "8.3 Hard problems on recursion",
        "problems": [
          {
            "id": "dsa-118",
            "sectionId": "dsa-sec-8",
            "order": 118,
            "title": "N Queen",
            "practiceLabel": "N-Queens - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/n-queens/description/",
            "youtubeUrl": "https://youtu.be/BxSXlYzXWAk",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/n-queens/",
            "articleTitle": "N-Queens | Leetcode 51 | Brute and Optimal Solution"
          },
          {
            "id": "dsa-119",
            "sectionId": "dsa-sec-8",
            "order": 119,
            "title": "Rat in a Maze",
            "practiceLabel": "Rat in a Maze Problem - I | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1",
            "youtubeUrl": "https://youtu.be/kjAtKzMJ-GM",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/rat-in-a-maze-problem/",
            "articleTitle": "Rat in a Maze Problem - I | GFG Practice | 2 different solutions"
          }
        ]
      }
    ]
  },
  {
    "id": "dsa-sec-9",
    "number": 9,
    "title": "9. Stacks and Queues",
    "subsections": [
      {
        "id": "dsa-sec-9-sub-1",
        "title": "9.1 Learn the basics",
        "problems": [
          {
            "id": "dsa-120",
            "sectionId": "dsa-sec-9",
            "order": 120,
            "title": "Implement Stack using Arrays",
            "practiceLabel": "Implement stack using array | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/implement-stack-using-array/1",
            "youtubeUrl": "https://youtu.be/qP0L6LZ3i2Q",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/implement-stack-using-array/",
            "articleTitle": "Implement Stack Using Array | GFG Practice | Complete Guide in Python"
          },
          {
            "id": "dsa-121",
            "sectionId": "dsa-sec-9",
            "order": 121,
            "title": "Implement Queue using Arrays",
            "practiceLabel": "Implement Queue using array | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/implement-queue-using-array/1",
            "youtubeUrl": "https://youtu.be/FeoV_qD453A",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/implement-queue-using-array/",
            "articleTitle": "Implement Queue Using Array: Complete Guide with Normal and Optimal Solutions"
          },
          {
            "id": "dsa-122",
            "sectionId": "dsa-sec-9",
            "order": 122,
            "title": "Understand Deque in Python",
            "practiceLabel": "Theory [Watch the Video]",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/count-digits5716/1",
            "youtubeUrl": "https://youtu.be/IqCe1e6l6Jo",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-123",
            "sectionId": "dsa-sec-9",
            "order": 123,
            "title": "Implement Stack using Queue",
            "practiceLabel": "Implement Stack using Queues - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/implement-stack-using-queues/description/",
            "youtubeUrl": "https://youtu.be/CTzX4vS5HB8",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/implement-stack-using-queues/",
            "articleTitle": "Implement Stack using Queues | Leetcode 225 | Complete Python Code"
          },
          {
            "id": "dsa-124",
            "sectionId": "dsa-sec-9",
            "order": 124,
            "title": "Implement Queue using Stack",
            "practiceLabel": "Implement Queue using Stacks - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/implement-queue-using-stacks/description/",
            "youtubeUrl": "https://youtu.be/1U-FKK4p6VE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/implement-queue-using-stacks/",
            "articleTitle": "Implement Queue using Stacks | Leetcode 232 | Using 2 stacks"
          },
          {
            "id": "dsa-125",
            "sectionId": "dsa-sec-9",
            "order": 125,
            "title": "Implement stack using Linkedlist",
            "practiceLabel": "Implement Stack using Linked List | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/implement-stack-using-linked-list/1",
            "youtubeUrl": "https://youtu.be/N3T6wlfoEaM",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/implement-stack-using-linked-list/",
            "articleTitle": "Stack using Linked List | Optimal Solution"
          },
          {
            "id": "dsa-126",
            "sectionId": "dsa-sec-9",
            "order": 126,
            "title": "Implement queue using Linkedlist",
            "practiceLabel": "Implement Queue using Linked List | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/implement-queue-using-linked-list/1",
            "youtubeUrl": "https://youtu.be/N3T6wlfoEaM",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/implement-queue-using-linked-list/",
            "articleTitle": "Queue using Linked List | Complete Guide in Python"
          },
          {
            "id": "dsa-127",
            "sectionId": "dsa-sec-9",
            "order": 127,
            "title": "Check for balanced paranthesis",
            "practiceLabel": "Valid Parentheses - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/valid-parentheses/description/",
            "youtubeUrl": "https://youtu.be/mnNsoWg2IO0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/valid-parentheses/",
            "articleTitle": "Valid Parentheses | Leetcode 20 | Stack implementation"
          },
          {
            "id": "dsa-128",
            "sectionId": "dsa-sec-9",
            "order": 128,
            "title": "Implement Min Stack",
            "practiceLabel": "Min Stack - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/min-stack/description/",
            "youtubeUrl": "https://youtu.be/8BZDEeY-yUc",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/min-stack/",
            "articleTitle": "Min Stack | Leetcode 155 | Optimal Solution in Python"
          }
        ]
      },
      {
        "id": "dsa-sec-9-sub-2",
        "title": "9.2 Prefix, Infix, Postfix conversions",
        "problems": [
          {
            "id": "dsa-129",
            "sectionId": "dsa-sec-9",
            "order": 129,
            "title": "Infix to Postfix Conversion using Stack",
            "practiceLabel": "Infix to Postfix | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/infix-to-postfix-1587115620/1",
            "youtubeUrl": "https://youtu.be/cWdtik-TGd0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/infix-postfix-prefix-conversions-explained-in-python/",
            "articleTitle": "Infix, Postfix, Prefix Conversions explained in Python"
          },
          {
            "id": "dsa-130",
            "sectionId": "dsa-sec-9",
            "order": 130,
            "title": "Prefix to Infix Conversion",
            "practiceLabel": "Prefix to Infix Conversion | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/prefix-to-infix-conversion/1",
            "youtubeUrl": "https://youtu.be/cWdtik-TGd0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/infix-postfix-prefix-conversions-explained-in-python/",
            "articleTitle": "Infix, Postfix, Prefix Conversions explained in Python"
          },
          {
            "id": "dsa-131",
            "sectionId": "dsa-sec-9",
            "order": 131,
            "title": "Prefix to Postfix Conversion",
            "practiceLabel": "Prefix to Postfix Conversion | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/prefix-to-postfix-conversion/1",
            "youtubeUrl": "https://youtu.be/cWdtik-TGd0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/infix-postfix-prefix-conversions-explained-in-python/",
            "articleTitle": "Infix, Postfix, Prefix Conversions explained in Python"
          },
          {
            "id": "dsa-132",
            "sectionId": "dsa-sec-9",
            "order": 132,
            "title": "Postfix to Prefix Conversion",
            "practiceLabel": "Postfix to Prefix Conversion | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/postfix-to-prefix-conversion/1",
            "youtubeUrl": "https://youtu.be/cWdtik-TGd0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/infix-postfix-prefix-conversions-explained-in-python/",
            "articleTitle": "Infix, Postfix, Prefix Conversions explained in Python"
          },
          {
            "id": "dsa-133",
            "sectionId": "dsa-sec-9",
            "order": 133,
            "title": "Postfix to Infix",
            "practiceLabel": "Postfix to Infix Conversion | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/postfix-to-infix-conversion/1",
            "youtubeUrl": "https://youtu.be/cWdtik-TGd0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/infix-postfix-prefix-conversions-explained-in-python/",
            "articleTitle": "Infix, Postfix, Prefix Conversions explained in Python"
          },
          {
            "id": "dsa-134",
            "sectionId": "dsa-sec-9",
            "order": 134,
            "title": "Convert Infix To Prefix Notation",
            "practiceLabel": "Infix to Postfix | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/infix-to-postfix-1587115620/1",
            "youtubeUrl": "https://youtu.be/cWdtik-TGd0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/infix-postfix-prefix-conversions-explained-in-python/",
            "articleTitle": "Infix, Postfix, Prefix Conversions explained in Python"
          }
        ]
      },
      {
        "id": "dsa-sec-9-sub-3",
        "title": "9.3 Monotonic Stack/Queue Problems",
        "problems": [
          {
            "id": "dsa-135",
            "sectionId": "dsa-sec-9",
            "order": 135,
            "title": "Next Greater Element",
            "practiceLabel": "Next Greater Element | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/next-larger-element-1587115620/1",
            "youtubeUrl": "https://youtu.be/i7N07gXrqh0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/next-larger-element/",
            "articleTitle": "Next Greater Element | Optimal Solution using Stack"
          },
          {
            "id": "dsa-136",
            "sectionId": "dsa-sec-9",
            "order": 136,
            "title": "Next Greater Element 2",
            "practiceLabel": "Next Greater Element II - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/next-greater-element-ii/description/",
            "youtubeUrl": "https://youtu.be/WKg2D9HY52Q",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/next-greater-element-ii/",
            "articleTitle": "Next Greater Element II | Leetcode 503 | Imaginary List Optimal Solution"
          },
          {
            "id": "dsa-137",
            "sectionId": "dsa-sec-9",
            "order": 137,
            "title": "Asteroid Collision",
            "practiceLabel": "Asteroid Collision - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/asteroid-collision/description/",
            "youtubeUrl": "https://youtu.be/VLw3GaRz_aQ",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/asteroid-collision/",
            "articleTitle": "Asteroid Collision | Leetcode 735 | Optimal Stack Solution"
          }
        ]
      }
    ]
  },
  {
    "id": "dsa-sec-10",
    "number": 10,
    "title": "10. Sliding Window and Two Pointers",
    "subsections": [
      {
        "id": "dsa-sec-10-sub-1",
        "title": "10.1 Medium level Problems",
        "problems": [
          {
            "id": "dsa-138",
            "sectionId": "dsa-sec-10",
            "order": 138,
            "title": "Longest Substring Without Repeating Characters",
            "practiceLabel": "Longest Substring Without Repeating Characters - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/longest-substring-without-repeating-characters/description/",
            "youtubeUrl": "https://youtu.be/_zpYpeIREPE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/longest-substring-without-repeating-characters/",
            "articleTitle": "https://codeanddebug.in/blog/longest-substring-without-repeating-characters/"
          },
          {
            "id": "dsa-139",
            "sectionId": "dsa-sec-10",
            "order": 139,
            "title": "Max Consecutive Ones III",
            "practiceLabel": "Max Consecutive Ones III - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/max-consecutive-ones-iii/description/",
            "youtubeUrl": "https://youtu.be/VgmNapc5ycQ",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/max-consecutive-ones-iii/",
            "articleTitle": "Max Consecutive Ones III | Leetcode 1004 | Fixed Window Solution"
          },
          {
            "id": "dsa-140",
            "sectionId": "dsa-sec-10",
            "order": 140,
            "title": "Fruit Into Baskets",
            "practiceLabel": "Fruit Into Baskets - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/fruit-into-baskets/description/",
            "youtubeUrl": "https://youtu.be/bXM1YNPmrwo",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/fruit-into-baskets/",
            "articleTitle": "Fruit Into Baskets | Leetcode 904 | Optimal Solution using Sliding Window"
          },
          {
            "id": "dsa-141",
            "sectionId": "dsa-sec-10",
            "order": 141,
            "title": "Maximum point you can obtain from cards",
            "practiceLabel": "Maximum Points You Can Obtain from Cards - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/description/",
            "youtubeUrl": "https://youtu.be/SuwXaaXeOa0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/maximum-points-you-can-obtain-from-cards/",
            "articleTitle": "Maximum Points You Can Obtain from Cards | Leetcode 1423"
          }
        ]
      }
    ]
  },
  {
    "id": "dsa-sec-11",
    "number": 11,
    "title": "11. Greedy Algorithms",
    "subsections": [
      {
        "id": "dsa-sec-11-sub-1",
        "title": "11.1 Easy Level Problems",
        "problems": [
          {
            "id": "dsa-142",
            "sectionId": "dsa-sec-11",
            "order": 142,
            "title": "Assign Cookies",
            "practiceLabel": "Assign Cookies - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/assign-cookies/description/",
            "youtubeUrl": "https://youtu.be/zbOVRO7xV-0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/assign-cookies/",
            "articleTitle": "Assign Cookies | Leetcode 455 | Optimal Greedy Solution"
          },
          {
            "id": "dsa-143",
            "sectionId": "dsa-sec-11",
            "order": 143,
            "title": "Fractional Knapsack Problem",
            "practiceLabel": "Fractional Knapsack | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1",
            "youtubeUrl": "https://youtu.be/K_qtZbLSYm0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/fractional-knapsack/",
            "articleTitle": "https://codeanddebug.in/blog/fractional-knapsack/"
          },
          {
            "id": "dsa-144",
            "sectionId": "dsa-sec-11",
            "order": 144,
            "title": "Greedy algorithm to find minimum number of coins",
            "practiceLabel": "Minimum number of Coins | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/-minimum-number-of-coins4426/1",
            "youtubeUrl": "https://youtu.be/hMcQXvJpT2o",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/minimum-number-of-coins/",
            "articleTitle": "Minimum number of Coins | Greedy Algorithm Solution"
          },
          {
            "id": "dsa-145",
            "sectionId": "dsa-sec-11",
            "order": 145,
            "title": "Lemonade Change",
            "practiceLabel": "Lemonade Change - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/lemonade-change/description/",
            "youtubeUrl": "https://youtu.be/OtxKdaDnEOE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/lemonade-change/",
            "articleTitle": "Lemonade Change | Leetcode 860 | Greedy Solution"
          }
        ]
      },
      {
        "id": "dsa-sec-11-sub-2",
        "title": "11.2 Medium/Hard Level Problems",
        "problems": [
          {
            "id": "dsa-146",
            "sectionId": "dsa-sec-11",
            "order": 146,
            "title": "N meetings in one room",
            "practiceLabel": "N meetings in one room | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/n-meetings-in-one-room-1587115620/1",
            "youtubeUrl": "https://youtu.be/OnQlEihg1sA",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/n-meetings-in-one-room/",
            "articleTitle": "N meetings in one room | Greedy Solution"
          },
          {
            "id": "dsa-147",
            "sectionId": "dsa-sec-11",
            "order": 147,
            "title": "Jump Game",
            "practiceLabel": "Jump Game - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/jump-game/description/",
            "youtubeUrl": "https://youtu.be/kw8mIiTkLK4",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/jump-game/",
            "articleTitle": "Jump Game | Leetcode 55 | Greedy Solution"
          },
          {
            "id": "dsa-148",
            "sectionId": "dsa-sec-11",
            "order": 148,
            "title": "Jump Game 2",
            "practiceLabel": "Jump Game II - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/jump-game-ii/description/",
            "youtubeUrl": "https://youtu.be/H4Tv4-yi9m8",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/jump-game-ii/",
            "articleTitle": "Jump Game II | Leetcode 45 | Recursive and Greedy Solution"
          },
          {
            "id": "dsa-149",
            "sectionId": "dsa-sec-11",
            "order": 149,
            "title": "Minimum number of platforms required for a railway",
            "practiceLabel": "Minimum Platforms | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/minimum-platforms-1587115620/1",
            "youtubeUrl": "https://youtu.be/z5yb0JGi4OE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/minimum-platforms/",
            "articleTitle": "Minimum Platforms | Optimal Greedy Solution"
          }
        ]
      }
    ]
  },
  {
    "id": "dsa-sec-12",
    "number": 12,
    "title": "12. Binary Trees",
    "subsections": [
      {
        "id": "dsa-sec-12-sub-1",
        "title": "12.1 Learn Traversal",
        "problems": [
          {
            "id": "dsa-150",
            "sectionId": "dsa-sec-12",
            "order": 150,
            "title": "Introduction to Trees",
            "practiceLabel": "Introduction to Trees | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/introduction-to-trees/1",
            "youtubeUrl": "https://youtu.be/zquPPfnD87U",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-151",
            "sectionId": "dsa-sec-12",
            "order": 151,
            "title": "Create Binary Tree",
            "practiceLabel": "Binary Tree Representation | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/binary-tree-representation/1",
            "youtubeUrl": "https://youtu.be/qp2ct1cOgdM",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-152",
            "sectionId": "dsa-sec-12",
            "order": 152,
            "title": "Binary Tree Traversals in Binary Tree",
            "practiceLabel": "Tree Traversals - Naukri Code 360",
            "practiceUrl": "https://www.naukri.com/code360/problems/tree-traversal_981269",
            "youtubeUrl": "https://youtu.be/ev0JrFgPO4E",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/depth-first-search-in-binary-trees/",
            "articleTitle": "A Beginner\u2019s Guide to Preorder, Inorder & Postorder Traversals"
          },
          {
            "id": "dsa-153",
            "sectionId": "dsa-sec-12",
            "order": 153,
            "title": "Preorder Traversal of Binary Tree",
            "practiceLabel": "Binary Tree Preorder Traversal - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/binary-tree-preorder-traversal/description/",
            "youtubeUrl": "https://youtu.be/ev0JrFgPO4E",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/depth-first-search-in-binary-trees/",
            "articleTitle": "A Beginner\u2019s Guide to Preorder, Inorder & Postorder Traversals"
          },
          {
            "id": "dsa-154",
            "sectionId": "dsa-sec-12",
            "order": 154,
            "title": "Inorder Traversal of Binary Tree",
            "practiceLabel": "Binary Tree Inorder Traversal - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/binary-tree-inorder-traversal/description/",
            "youtubeUrl": "https://youtu.be/ev0JrFgPO4E",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/depth-first-search-in-binary-trees/",
            "articleTitle": "A Beginner\u2019s Guide to Preorder, Inorder & Postorder Traversals"
          },
          {
            "id": "dsa-155",
            "sectionId": "dsa-sec-12",
            "order": 155,
            "title": "Post-order Traversal of Binary Tree",
            "practiceLabel": "Binary Tree Postorder Traversal - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/binary-tree-postorder-traversal/description/",
            "youtubeUrl": "https://youtu.be/ev0JrFgPO4E",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/depth-first-search-in-binary-trees/",
            "articleTitle": "A Beginner\u2019s Guide to Preorder, Inorder & Postorder Traversals"
          },
          {
            "id": "dsa-156",
            "sectionId": "dsa-sec-12",
            "order": 156,
            "title": "Level order Traversal / Level order traversal in spiral form",
            "practiceLabel": "Binary Tree Level Order Traversal - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/binary-tree-level-order-traversal/description/",
            "youtubeUrl": "https://youtu.be/tRhWzxU-oH0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/breadth-first-search-in-binary-trees/",
            "articleTitle": "Breadth-First Search in Binary Trees: Level-Order Traversal with Python"
          }
        ]
      },
      {
        "id": "dsa-sec-12-sub-2",
        "title": "12.2 Medium Level Problems",
        "problems": [
          {
            "id": "dsa-157",
            "sectionId": "dsa-sec-12",
            "order": 157,
            "title": "Height of a Binary Tree",
            "practiceLabel": "Maximum Depth of Binary Tree - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/maximum-depth-of-binary-tree/description/",
            "youtubeUrl": "https://youtu.be/qYMxdq2abD8",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/maximum-depth-of-binary-tree/",
            "articleTitle": "Maximum Depth of Binary Tree | Explained with Examples"
          },
          {
            "id": "dsa-158",
            "sectionId": "dsa-sec-12",
            "order": 158,
            "title": "Check if the Binary tree is height-balanced or not",
            "practiceLabel": "Balanced Binary Tree - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/balanced-binary-tree/description/",
            "youtubeUrl": "https://youtu.be/zvJZ8A7mBOY",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/balanced-binary-tree/",
            "articleTitle": "Balanced Binary Tree | Leetcode 110 | Optimal and Slightly Optimal Solutions"
          },
          {
            "id": "dsa-159",
            "sectionId": "dsa-sec-12",
            "order": 159,
            "title": "Diameter of Binary Tree",
            "practiceLabel": "Diameter of Binary Tree - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/diameter-of-binary-tree/description/",
            "youtubeUrl": "https://youtu.be/KsADe9oiK1A",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/diameter-of-binary-tree/",
            "articleTitle": "Diameter of Binary Tree"
          },
          {
            "id": "dsa-160",
            "sectionId": "dsa-sec-12",
            "order": 160,
            "title": "Maximum path sum",
            "practiceLabel": "Binary Tree Maximum Path Sum - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/binary-tree-maximum-path-sum/description/",
            "youtubeUrl": "https://youtu.be/kpEWBjT3gbI",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/binary-tree-maximum-path-sum/",
            "articleTitle": "Binary Tree Maximum Path Sum | Leetcode 124 | Detailed Recursive Solution"
          },
          {
            "id": "dsa-161",
            "sectionId": "dsa-sec-12",
            "order": 161,
            "title": "Top View of Binary Tree",
            "practiceLabel": "Top View of Binary Tree | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1",
            "youtubeUrl": "https://youtu.be/g8cmtH2pCj8",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/top-view-of-binary-tree/",
            "articleTitle": "Top View of Binary Tree | BFS with Horizontal Distance Mapping"
          },
          {
            "id": "dsa-162",
            "sectionId": "dsa-sec-12",
            "order": 162,
            "title": "Bottom View of Binary Tree",
            "practiceLabel": "Bottom View of Binary Tree | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/bottom-view-of-binary-tree/1",
            "youtubeUrl": "https://youtu.be/KRMSZ8-vQcE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/bottom-view-of-binary-tree/",
            "articleTitle": "Bottom View of Binary Tree | BFS with Horizontal Distance Mapping"
          },
          {
            "id": "dsa-163",
            "sectionId": "dsa-sec-12",
            "order": 163,
            "title": "Right/Left View of Binary Tree",
            "practiceLabel": "Binary Tree Right Side View - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/binary-tree-right-side-view/description/",
            "youtubeUrl": "https://youtu.be/91dm6RRruhM",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/binary-tree-right-side-view/",
            "articleTitle": "Binary Tree Right Side View | Leetcode 199 | BFS and DFS Approaches"
          }
        ]
      }
    ]
  },
  {
    "id": "dsa-sec-13",
    "number": 13,
    "title": "13. Binary Search Trees",
    "subsections": [
      {
        "id": "dsa-sec-13-sub-1",
        "title": "13.1 Introduction",
        "problems": [
          {
            "id": "dsa-164",
            "sectionId": "dsa-sec-13",
            "order": 164,
            "title": "Introduction to Binary Search Tree",
            "practiceLabel": "Binary Search Trees | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/binary-search-trees/1",
            "youtubeUrl": "https://youtu.be/31g6lkNiEik",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-165",
            "sectionId": "dsa-sec-13",
            "order": 165,
            "title": "Search in a Binary Search Tree",
            "practiceLabel": "Search in a Binary Search Tree - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/search-in-a-binary-search-tree/description/",
            "youtubeUrl": "https://youtu.be/nF3EcB3grg8",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-166",
            "sectionId": "dsa-sec-13",
            "order": 166,
            "title": "Find Min/Max in BST",
            "practiceLabel": "Minimum element in BST | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/minimum-element-in-bst/1",
            "youtubeUrl": "https://youtu.be/GIHS4wevMFU",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          }
        ]
      },
      {
        "id": "dsa-sec-13-sub-2",
        "title": "13.2 Practice Problems",
        "problems": [
          {
            "id": "dsa-167",
            "sectionId": "dsa-sec-13",
            "order": 167,
            "title": "Ceil in a Binary Search Tree",
            "practiceLabel": "Ceil in BST | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/implementing-ceil-in-bst/1",
            "youtubeUrl": "https://youtu.be/GIHwR_vsmt4",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-168",
            "sectionId": "dsa-sec-13",
            "order": 168,
            "title": "Floor in a Binary Search Tree",
            "practiceLabel": "Floor in BST | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/floor-in-bst/1",
            "youtubeUrl": "https://youtu.be/wEaEmxyYDNs",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-169",
            "sectionId": "dsa-sec-13",
            "order": 169,
            "title": "Insert a given Node in Binary Search Tree",
            "practiceLabel": "Insert into a Binary Search Tree - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/insert-into-a-binary-search-tree/description/",
            "youtubeUrl": "https://youtu.be/CLdBM8j_J3c",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-170",
            "sectionId": "dsa-sec-13",
            "order": 170,
            "title": "Delete a Node in Binary Search Tree",
            "practiceLabel": "Delete Node in a BST - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/delete-node-in-a-bst/description/",
            "youtubeUrl": "https://youtu.be/GKvN-M15NkE",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-171",
            "sectionId": "dsa-sec-13",
            "order": 171,
            "title": "Morris Preorder/Inorder Traversal of a Binary Tree",
            "practiceLabel": "Binary Tree Inorder Traversal - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/binary-tree-inorder-traversal/description/",
            "youtubeUrl": "https://youtu.be/JwVhYBDVUQ0",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-172",
            "sectionId": "dsa-sec-13",
            "order": 172,
            "title": "Find K-th smallest/largest element in BST",
            "practiceLabel": "Kth Smallest Element in a BST - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/description/",
            "youtubeUrl": "https://youtu.be/q4SXMP-BUkk",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-173",
            "sectionId": "dsa-sec-13",
            "order": 173,
            "title": "Check if a tree is a BST or BT",
            "practiceLabel": "Validate Binary Search Tree - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/validate-binary-search-tree/description/",
            "youtubeUrl": "https://youtu.be/ah604p9o5rA",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-174",
            "sectionId": "dsa-sec-13",
            "order": 174,
            "title": "LCA in Binary Search Tree",
            "practiceLabel": "Lowest Common Ancestor of a Binary Search Tree - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/description/",
            "youtubeUrl": "https://youtu.be/huVyorR9rxE",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-175",
            "sectionId": "dsa-sec-13",
            "order": 175,
            "title": "Inorder Successor/Predecessor in BST",
            "practiceLabel": "Inorder Successor in BST - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/inorder-successor-in-bst/description/",
            "youtubeUrl": "https://youtu.be/-PHBkE0u9GA",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          }
        ]
      }
    ]
  },
  {
    "id": "dsa-sec-14",
    "number": 14,
    "title": "14. Heaps (do after binary trees)",
    "subsections": [
      {
        "id": "dsa-sec-14-sub-1",
        "title": "14.1 Introduction to Heaps",
        "problems": [
          {
            "id": "dsa-176",
            "sectionId": "dsa-sec-14",
            "order": 176,
            "title": "Introduction to Priority Queues using Binary Heaps",
            "practiceLabel": "Implementation of Priority Queue using Binary Heap | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/implementation-of-priority-queue-using-binary-heap/1",
            "youtubeUrl": "https://youtu.be/rUNcm2PgzPU",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-177",
            "sectionId": "dsa-sec-14",
            "order": 177,
            "title": "Heapify Algorithm",
            "practiceLabel": null,
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/uLv4UGQi-1U",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-178",
            "sectionId": "dsa-sec-14",
            "order": 178,
            "title": "Build Heap from a Given Array",
            "practiceLabel": null,
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/dTviye190jU",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-179",
            "sectionId": "dsa-sec-14",
            "order": 179,
            "title": "Implement Min Heap",
            "practiceLabel": null,
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/Eq0TFkdsL0c",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-180",
            "sectionId": "dsa-sec-14",
            "order": 180,
            "title": "Implement Max Heap",
            "practiceLabel": null,
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/xdy3XyiJeyE",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-181",
            "sectionId": "dsa-sec-14",
            "order": 181,
            "title": "Check if an Array Represents a Min Heap",
            "practiceLabel": null,
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/AxcEJLQBELU",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-182",
            "sectionId": "dsa-sec-14",
            "order": 182,
            "title": "Convert Min Heap to Max Heap",
            "practiceLabel": null,
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/VHdKsoRft8U",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          }
        ]
      },
      {
        "id": "dsa-sec-14-sub-2",
        "title": "14.2 Medium level problems",
        "problems": [
          {
            "id": "dsa-183",
            "sectionId": "dsa-sec-14",
            "order": 183,
            "title": "Kth largest element in an array [use priority queue]",
            "practiceLabel": "Kth Largest Element in an Array - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/kth-largest-element-in-an-array/description/",
            "youtubeUrl": null,
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-184",
            "sectionId": "dsa-sec-14",
            "order": 184,
            "title": "Kth smallest element in an array [use priority queue]",
            "practiceLabel": "Kth smallest element | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/kth-smallest-element5635/1",
            "youtubeUrl": null,
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-185",
            "sectionId": "dsa-sec-14",
            "order": 185,
            "title": "Merge M sorted Lists",
            "practiceLabel": "Merge k Sorted Lists - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/merge-k-sorted-lists/description/",
            "youtubeUrl": null,
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-186",
            "sectionId": "dsa-sec-14",
            "order": 186,
            "title": "Replace each array element by its corresponding rank",
            "practiceLabel": "Replace elements by its rank in the array | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/replace-elements-by-its-rank-in-the-array/1",
            "youtubeUrl": null,
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-187",
            "sectionId": "dsa-sec-14",
            "order": 187,
            "title": "Task Scheduler",
            "practiceLabel": "Task Scheduler - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/task-scheduler/description/",
            "youtubeUrl": null,
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-188",
            "sectionId": "dsa-sec-14",
            "order": 188,
            "title": "Hands of Straights",
            "practiceLabel": "Hand of Straights - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/hand-of-straights/description/",
            "youtubeUrl": null,
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          }
        ]
      }
    ]
  },
  {
    "id": "dsa-sec-15",
    "number": 15,
    "title": "15. Graphs",
    "subsections": [
      {
        "id": "dsa-sec-15-sub-1",
        "title": "15.1 Introduction to Graphs",
        "problems": [
          {
            "id": "dsa-189",
            "sectionId": "dsa-sec-15",
            "order": 189,
            "title": "Graph and Types",
            "practiceLabel": "Graph and Vertices | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/graph-and-vertices/1",
            "youtubeUrl": "https://youtu.be/JIVnSenyoRU",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-190",
            "sectionId": "dsa-sec-15",
            "order": 190,
            "title": "Graph Representation",
            "practiceLabel": "Print adjacency list | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/print-adjacency-list-1587115620/1",
            "youtubeUrl": "https://youtu.be/YS4FmJBHHDI",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-191",
            "sectionId": "dsa-sec-15",
            "order": 191,
            "title": "Connected Components",
            "practiceLabel": "Number of Connected Components in an Undirected Graph - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/description/",
            "youtubeUrl": "https://youtu.be/YSROdEqf3ow",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-192",
            "sectionId": "dsa-sec-15",
            "order": 192,
            "title": "BFS",
            "practiceLabel": "BFS of graph | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/bfs-traversal-of-graph/1",
            "youtubeUrl": "https://youtu.be/lxOw5e7ZuVg",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/breadth-first-search-in-graph/",
            "articleTitle": "BFS Traversal in Graph | Explained using Code"
          },
          {
            "id": "dsa-193",
            "sectionId": "dsa-sec-15",
            "order": 193,
            "title": "DFS",
            "practiceLabel": "DFS of Graph | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/depth-first-traversal-for-a-graph/1",
            "youtubeUrl": "https://youtu.be/eqch9gKiWEQ",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/depth-first-search-in-graph/",
            "articleTitle": "DFS Traversal in Graph | Explained using Code"
          }
        ]
      },
      {
        "id": "dsa-sec-15-sub-2",
        "title": "15.2 Problems based on BFS & DFS",
        "problems": [
          {
            "id": "dsa-194",
            "sectionId": "dsa-sec-15",
            "order": 194,
            "title": "Rotten Oranges",
            "practiceLabel": "Rotting Oranges - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/rotting-oranges/description/",
            "youtubeUrl": "https://youtu.be/sBspSzNU7Oc",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/rotting-oranges-leetcode-994/",
            "articleTitle": "Rotting Oranges | Leetcode 994 | Explained"
          },
          {
            "id": "dsa-195",
            "sectionId": "dsa-sec-15",
            "order": 195,
            "title": "Flood fill",
            "practiceLabel": "Flood Fill - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/flood-fill/description/",
            "youtubeUrl": "https://youtu.be/nisRNyt4ww4",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/flood-fill-leetcode-733/",
            "articleTitle": "Flood Fill | Leetcode 733 | DFS and BFS Approach"
          },
          {
            "id": "dsa-196",
            "sectionId": "dsa-sec-15",
            "order": 196,
            "title": "Cycle Detection in undirected Graph (bfs)",
            "practiceLabel": "Detect cycle in an undirected graph | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1",
            "youtubeUrl": "https://youtu.be/k7Hd32SiRGo",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/detect-cycle-in-an-undirected-graph-using-bfs/",
            "articleTitle": "Detect cycle in an undirected graph using BFS"
          },
          {
            "id": "dsa-197",
            "sectionId": "dsa-sec-15",
            "order": 197,
            "title": "Cycle Detection in undirected Graph (dfs)",
            "practiceLabel": "Detect cycle in an undirected graph | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1",
            "youtubeUrl": "https://youtu.be/XUKV0_AFh44",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/detect-cycle-in-an-undirected-graph-using-dfs/",
            "articleTitle": "Detect cycle in an undirected graph using DFS"
          },
          {
            "id": "dsa-198",
            "sectionId": "dsa-sec-15",
            "order": 198,
            "title": "0/1 Matrix (Bfs Problem)",
            "practiceLabel": "01 Matrix - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/01-matrix/description/",
            "youtubeUrl": "https://youtu.be/p-omSwqOjaI",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/01-matrix-leetcode-542/",
            "articleTitle": "01 Matrix | Leetcode 542 | Explained using BFS"
          },
          {
            "id": "dsa-199",
            "sectionId": "dsa-sec-15",
            "order": 199,
            "title": "Surrounded Regions (dfs)",
            "practiceLabel": "Surrounded Regions - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/surrounded-regions/description/",
            "youtubeUrl": "https://youtu.be/n05WmMKTcGo",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/surrounded-regions-leetcode-130/",
            "articleTitle": "Surrounded Regions | Leetcode 130 | Explained using DFS"
          },
          {
            "id": "dsa-200",
            "sectionId": "dsa-sec-15",
            "order": 200,
            "title": "Number of Enclaves [flood fill implementation - multisource]",
            "practiceLabel": "Number of Enclaves - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/number-of-enclaves/description/",
            "youtubeUrl": "https://youtu.be/ScDd1Z2zToI",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/number-of-enclaves-leetcode-1020/",
            "articleTitle": "Number of Enclaves | Leetcode 1020 | Explained using BFS"
          },
          {
            "id": "dsa-201",
            "sectionId": "dsa-sec-15",
            "order": 201,
            "title": "Word ladder - 1",
            "practiceLabel": "Word Ladder - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/word-ladder/description/",
            "youtubeUrl": "https://youtu.be/hxZQY5U__NM",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/word-ladder-leetcode-127/",
            "articleTitle": "Word Ladder | Leetcode 127 | Explained using BFS"
          },
          {
            "id": "dsa-202",
            "sectionId": "dsa-sec-15",
            "order": 202,
            "title": "Word ladder - 2",
            "practiceLabel": "Word Ladder II - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/word-ladder-ii/description/",
            "youtubeUrl": "https://youtu.be/JkPYpeLl4_Q",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/word-ladder-ii-leetcode-126/",
            "articleTitle": "Word Ladder II | Leetcode 126 | Shortest Transformation Sequences with BFS"
          },
          {
            "id": "dsa-203",
            "sectionId": "dsa-sec-15",
            "order": 203,
            "title": "Number of Islands",
            "practiceLabel": "Number of Islands - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/number-of-islands/description/",
            "youtubeUrl": "https://youtu.be/_vh_eWEiEl8",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/number-of-islands-leetcode-200/",
            "articleTitle": "Number of Islands | Leetcode 200 | Explained using BFS and DFS"
          },
          {
            "id": "dsa-204",
            "sectionId": "dsa-sec-15",
            "order": 204,
            "title": "Number of Distinct Islands [dfs multisource]",
            "practiceLabel": "Number of Distinct Islands | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/number-of-distinct-islands/1",
            "youtubeUrl": "https://youtu.be/-mMmf3BAfLc",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/number-of-distinct-islands/",
            "articleTitle": "Number of Distinct Islands | Simple DFS solution in Python"
          },
          {
            "id": "dsa-205",
            "sectionId": "dsa-sec-15",
            "order": 205,
            "title": "Bipartite Graph (DFS)",
            "practiceLabel": "Is Graph Bipartite? - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/is-graph-bipartite/description/",
            "youtubeUrl": "https://youtu.be/tJXPMjy5eEM",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/is-graph-bipartite/",
            "articleTitle": "Is Graph Bipartite? | Leetcode 785 | Easy 2-Color DFS Solution in Python"
          },
          {
            "id": "dsa-206",
            "sectionId": "dsa-sec-15",
            "order": 206,
            "title": "Cycle Detection in Directed Graph (DFS)",
            "practiceLabel": "Directed Graph Cycle | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1",
            "youtubeUrl": "https://youtu.be/BrxY15Gz2DY",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/detect-cycle-in-a-directed-graph/",
            "articleTitle": "Detect Cycle in a Directed Graph"
          }
        ]
      },
      {
        "id": "dsa-sec-15-sub-3",
        "title": "15.3 Topo Sort based problems",
        "problems": [
          {
            "id": "dsa-207",
            "sectionId": "dsa-sec-15",
            "order": 207,
            "title": "Topo Sort",
            "practiceLabel": "Topological sort | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/topological-sort/1",
            "youtubeUrl": "https://youtu.be/hy7lViJNkzg",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/topological-sort-in-graph/",
            "articleTitle": "Topological Sort in Graph | Simple DFS + Stack Solution in Python"
          },
          {
            "id": "dsa-208",
            "sectionId": "dsa-sec-15",
            "order": 208,
            "title": "Kahn's Algorithm",
            "practiceLabel": "Topological sort | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/topological-sort/1",
            "youtubeUrl": "https://youtu.be/I5E89BRSQ-o",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/topo-sort-kahns-algorithm/",
            "articleTitle": "Topological Sort (Kahn\u2019s Algorithm) \u2013 Simple BFS Solution in Python"
          },
          {
            "id": "dsa-209",
            "sectionId": "dsa-sec-15",
            "order": 209,
            "title": "Cycle Detection in Directed Graph (BFS)",
            "practiceLabel": "Detect cycle in a directed graph | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1",
            "youtubeUrl": "https://youtu.be/ZrwQaFY_4rE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/detect-cycle-in-a-directed-graph-kahns-algorithm-bfs/",
            "articleTitle": "Detect Cycle in a Directed Graph \u2013 Kahn's Algorithm (BFS Topological Check) in Python"
          },
          {
            "id": "dsa-210",
            "sectionId": "dsa-sec-15",
            "order": 210,
            "title": "Course Schedule - I",
            "practiceLabel": "Course Schedule - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/course-schedule/description/",
            "youtubeUrl": "https://youtu.be/q2mquGGPmwI",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/course-schedule-1/",
            "articleTitle": "Course Schedule | Leetcode 207 | Kahn\u2019s Algorithm Walk-through in Python"
          },
          {
            "id": "dsa-211",
            "sectionId": "dsa-sec-15",
            "order": 211,
            "title": "Course Schedule - II",
            "practiceLabel": "Course Schedule II - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/course-schedule-ii/description/",
            "youtubeUrl": "https://youtu.be/q2mquGGPmwI",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-212",
            "sectionId": "dsa-sec-15",
            "order": 212,
            "title": "Find eventual safe states (BFS)",
            "practiceLabel": "Find Eventual Safe States - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/find-eventual-safe-states/description/",
            "youtubeUrl": "https://youtu.be/bJLIEOPH4Nc",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/find-eventual-safe-states-bfs/",
            "articleTitle": "Find Eventual Safe States | Leetcode 802 | Kahn\u2019s Algorithm (BFS) Solution"
          },
          {
            "id": "dsa-213",
            "sectionId": "dsa-sec-15",
            "order": 213,
            "title": "Find eventual safe states (DFS)",
            "practiceLabel": "Find Eventual Safe States - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/find-eventual-safe-states/description/",
            "youtubeUrl": "https://youtu.be/-MlOLKzruRY",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/find-eventual-safe-states-dfs/",
            "articleTitle": "Find Eventual Safe States | Leetcode 802 | DFS Solution"
          },
          {
            "id": "dsa-214",
            "sectionId": "dsa-sec-15",
            "order": 214,
            "title": "Alien dictionary",
            "practiceLabel": "Alien Dictionary | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/alien-dictionary/1",
            "youtubeUrl": "https://youtu.be/YjRRRTI3Bmo",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          }
        ]
      },
      {
        "id": "dsa-sec-15-sub-4",
        "title": "15.4 Shortest Path related Problems",
        "problems": [
          {
            "id": "dsa-215",
            "sectionId": "dsa-sec-15",
            "order": 215,
            "title": "Shortest Path in UG with unit weights",
            "practiceLabel": "Shortest path in Undirected Graph | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/shortest-path-in-undirected-graph-having-unit-distance/1",
            "youtubeUrl": "https://youtu.be/dRSEdDT7do0",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/shortest-path-in-an-undirected-graph/",
            "articleTitle": "Shortest Path in an Undirected Graph with Unit Distance \u2013 Clear BFS Solution in Python"
          },
          {
            "id": "dsa-216",
            "sectionId": "dsa-sec-15",
            "order": 216,
            "title": "Shortest Path in DAG",
            "practiceLabel": "Shortest path in Directed Acyclic Graph | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/shortest-path-in-undirected-graph/1",
            "youtubeUrl": "https://youtu.be/b8IB5UJ1p4U",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/shortest-path-in-a-weighted-dag-topological-sort/",
            "articleTitle": "Shortest Path in a Weighted Directed Acyclic Graph | Topological-Sort + Relaxation | Python"
          },
          {
            "id": "dsa-217",
            "sectionId": "dsa-sec-15",
            "order": 217,
            "title": "Djisktra's Algorithm [Using Priority Queue]",
            "practiceLabel": "Implementing Dijkstra Algorithm | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1",
            "youtubeUrl": "https://youtu.be/f0Xr7Bfg2Zk",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/dijkstra-algorithm-with-a-priority-queue/",
            "articleTitle": "Dijkstra\u2019s Algorithm with a Priority Queue"
          },
          {
            "id": "dsa-218",
            "sectionId": "dsa-sec-15",
            "order": 218,
            "title": "Djisktra's Algorithm [Using Set]",
            "practiceLabel": "Implementing Dijkstra Algorithm | Practice | GeeksforGeeks",
            "practiceUrl": null,
            "youtubeUrl": "https://youtu.be/2BLYnNwYpMA",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/dijkstra-algorithm-in-python-using-a-set/",
            "articleTitle": "Dijkstra\u2019s Algorithm in Python Using a Set"
          },
          {
            "id": "dsa-219",
            "sectionId": "dsa-sec-15",
            "order": 219,
            "title": "Why priority Queue is used in Djisktra's Algorithm",
            "practiceLabel": "Implementing Dijkstra Algorithm | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1",
            "youtubeUrl": "https://youtu.be/kb4O-6cbWZg",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-220",
            "sectionId": "dsa-sec-15",
            "order": 220,
            "title": "Print the Shortest Path",
            "practiceLabel": "Shortest Path in Weighted undirected graph | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/shortest-path-in-weighted-undirected-graph/1",
            "youtubeUrl": "https://youtu.be/laRgnK9uwCE",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/print-shortest-path-with-dijkstra-algorithm/",
            "articleTitle": "Printing the Actual Shortest Path with Dijkstra Algorithm"
          },
          {
            "id": "dsa-221",
            "sectionId": "dsa-sec-15",
            "order": 221,
            "title": "Shortest path in a binary maze",
            "practiceLabel": "Shortest Path in Binary Matrix - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/shortest-path-in-binary-matrix/description/",
            "youtubeUrl": "https://youtu.be/u6iPL2SQ0Fo",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/shortest-path-in-a-binary-matrix/",
            "articleTitle": "Shortest Path in a Binary Matrix | Leetcode 1091 | Dijkstra's Algorithm with Normal Queue (BFS)"
          },
          {
            "id": "dsa-222",
            "sectionId": "dsa-sec-15",
            "order": 222,
            "title": "Path with minimum effort",
            "practiceLabel": "Path With Minimum Effort - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/path-with-minimum-effort/description/",
            "youtubeUrl": "https://youtu.be/scW82V_e1FY",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/path-with-minimum-effort/",
            "articleTitle": "Path With Minimum Effort | Leetcode 1631 | Explained"
          },
          {
            "id": "dsa-223",
            "sectionId": "dsa-sec-15",
            "order": 223,
            "title": "Cheapest flights within k stops",
            "practiceLabel": "Cheapest Flights Within K Stops - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/cheapest-flights-within-k-stops/description/",
            "youtubeUrl": "https://youtu.be/8UJ4iq3LBUw",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/cheapest-flights-within-k-stops-leetcode-787-easy-bfs-approach-in-python/",
            "articleTitle": "Cheapest Flights Within K Stops | Leetcode 787 | Easy BFS Approach in Python - Code and Debug - Blog"
          },
          {
            "id": "dsa-224",
            "sectionId": "dsa-sec-15",
            "order": 224,
            "title": "Minimum steps to reach end from start by performing multiplication and mod operations with array elements",
            "practiceLabel": "Minimum Multiplications to reach End | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/minimum-multiplications-to-reach-end/1",
            "youtubeUrl": "https://youtu.be/HSp2KcyvQ6I",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/minimum-multiplications-to-reach-end-python-bfs/",
            "articleTitle": "https://codeanddebug.in/blog/minimum-multiplications-to-reach-end-python-bfs/"
          },
          {
            "id": "dsa-225",
            "sectionId": "dsa-sec-15",
            "order": 225,
            "title": "Number of ways to arrive at destination",
            "practiceLabel": "Number of Ways to Arrive at Destination - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/description/",
            "youtubeUrl": "https://youtu.be/7vFSTfY4uGM",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/number-of-ways-to-arrive-at-destination-python/",
            "articleTitle": "https://codeanddebug.in/blog/number-of-ways-to-arrive-at-destination-python/"
          },
          {
            "id": "dsa-226",
            "sectionId": "dsa-sec-15",
            "order": 226,
            "title": "Bellman Ford Algorithm",
            "practiceLabel": "Distance from the Source (Bellman-Ford Algorithm) | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/1",
            "youtubeUrl": "https://youtu.be/7C_w5RIEyoU",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/bellman-ford-algorithm/",
            "articleTitle": "https://codeanddebug.in/blog/bellman-ford-algorithm/"
          },
          {
            "id": "dsa-227",
            "sectionId": "dsa-sec-15",
            "order": 227,
            "title": "Floyd Warshal Algorithm",
            "practiceLabel": "Floyd Warshall | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/implementing-floyd-warshall2042/1",
            "youtubeUrl": "https://youtu.be/LULHxlvOhGc",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/floyd-warshall-vs-dijkstra-all-pairs-shortest-paths/",
            "articleTitle": "https://codeanddebug.in/blog/floyd-warshall-vs-dijkstra-all-pairs-shortest-paths/"
          },
          {
            "id": "dsa-228",
            "sectionId": "dsa-sec-15",
            "order": 228,
            "title": "Find the city with the smallest number of neighbors in a threshold distance",
            "practiceLabel": "Find the City With the Smallest Number of Neighbors at a Threshold Distance - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/description/",
            "youtubeUrl": "https://youtu.be/KludkoXzOXY",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/",
            "articleTitle": "https://codeanddebug.in/blog/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/"
          }
        ]
      },
      {
        "id": "dsa-sec-15-sub-5",
        "title": "15.5 Minimum Spanning Tree and Disjoint Set",
        "problems": [
          {
            "id": "dsa-229",
            "sectionId": "dsa-sec-15",
            "order": 229,
            "title": "Minimum Spanning Tree",
            "practiceLabel": "Minimum Spanning Tree | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1",
            "youtubeUrl": "https://youtu.be/Q-FY2yCRhvk",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-230",
            "sectionId": "dsa-sec-15",
            "order": 230,
            "title": "Prim's Algorithm",
            "practiceLabel": "Minimum Spanning Tree | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1",
            "youtubeUrl": "https://youtu.be/T2CNZcsYR7o",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-231",
            "sectionId": "dsa-sec-15",
            "order": 231,
            "title": "Disjoint Set [Union by Rank]",
            "practiceLabel": "Disjoint set (Union-Find) | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/disjoint-set-union-find/1",
            "youtubeUrl": "https://youtu.be/E__JlsiBTik",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-232",
            "sectionId": "dsa-sec-15",
            "order": 232,
            "title": "Disjoint Set [Union by Size]",
            "practiceLabel": "Disjoint set (Union-Find) | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/disjoint-set-union-find/1",
            "youtubeUrl": "https://youtu.be/E__JlsiBTik",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-233",
            "sectionId": "dsa-sec-15",
            "order": 233,
            "title": "Kruskal's Algorithm",
            "practiceLabel": "Minimum Spanning Tree | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1",
            "youtubeUrl": "https://youtu.be/LdknY_dfTyo",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-234",
            "sectionId": "dsa-sec-15",
            "order": 234,
            "title": "Number of Provinces",
            "practiceLabel": "Number of Provinces | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/number-of-provinces/1",
            "youtubeUrl": "https://youtu.be/SOmFfGoaW1w",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-235",
            "sectionId": "dsa-sec-15",
            "order": 235,
            "title": "Number of operations to make network connected",
            "practiceLabel": "Number of Operations to Make Network Connected - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/number-of-operations-to-make-network-connected/description/",
            "youtubeUrl": "https://youtu.be/RiW-WVWxO3k",
            "youtubeNote": null,
            "articleUrl": null,
            "articleTitle": null
          }
        ]
      }
    ]
  },
  {
    "id": "dsa-sec-16",
    "number": 16,
    "title": "16. Dynamic Programming",
    "subsections": [
      {
        "id": "dsa-sec-16-sub-1",
        "title": "16.1 Introduction to Dynamic Programming",
        "problems": [
          {
            "id": "dsa-236",
            "sectionId": "dsa-sec-16",
            "order": 236,
            "title": "Dynamic Programming Introduction",
            "practiceLabel": "Nth Fibonacci Number | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/nth-fibonacci-number1335/1",
            "youtubeUrl": "https://youtu.be/-CK7HfwqhLs",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/nth-fibonacci-number-introduction-to-dynamic-programming/",
            "articleTitle": "Nth Fibonacci Number using Dynamic Programming"
          }
        ]
      },
      {
        "id": "dsa-sec-16-sub-2",
        "title": "16.2 DP on 1D",
        "problems": [
          {
            "id": "dsa-237",
            "sectionId": "dsa-sec-16",
            "order": 237,
            "title": "Climbing Stars",
            "practiceLabel": "Climbing Stairs - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/climbing-stairs/description/",
            "youtubeUrl": "https://youtu.be/VB_Qj4VWYRg",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/climbing-stairs-leetcode-70/",
            "articleTitle": "Climbing Stairs | Leetcode 70 | Solved using Dynamic Programming"
          },
          {
            "id": "dsa-238",
            "sectionId": "dsa-sec-16",
            "order": 238,
            "title": "Frog Jump",
            "practiceLabel": "Geek Jump | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/geek-jump/1",
            "youtubeUrl": "https://youtu.be/oz15y1jeJRg",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/frog-jump/",
            "articleTitle": "https://codeanddebug.in/blog/frog-jump/"
          },
          {
            "id": "dsa-239",
            "sectionId": "dsa-sec-16",
            "order": 239,
            "title": "Maximum sum of non-adjacent elements",
            "practiceLabel": "House Robber - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/house-robber/description/",
            "youtubeUrl": "https://youtu.be/eyRPBmmUAc4",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/house-robber/",
            "articleTitle": "https://codeanddebug.in/blog/house-robber/"
          },
          {
            "id": "dsa-240",
            "sectionId": "dsa-sec-16",
            "order": 240,
            "title": "House Robber 2",
            "practiceLabel": "House Robber II - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/house-robber-ii/description/",
            "youtubeUrl": "https://youtu.be/9DXrm35Cvds",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/house-robber-ii/",
            "articleTitle": "House Robber II | Leetcode 213 | All 4 Solutions"
          }
        ]
      },
      {
        "id": "dsa-sec-16-sub-3",
        "title": "16.3 DP on 2D/3D or Grids",
        "problems": [
          {
            "id": "dsa-241",
            "sectionId": "dsa-sec-16",
            "order": 241,
            "title": "Ninja's Training",
            "practiceLabel": "Geek's Training | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/geeks-training/1",
            "youtubeUrl": "https://youtu.be/pbIWcpuzvYs",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/geeks-training/",
            "articleTitle": "Geek's Training | 2D Dynamic Programming | GFG Practice"
          },
          {
            "id": "dsa-242",
            "sectionId": "dsa-sec-16",
            "order": 242,
            "title": "Grid Unique Paths : DP on Grids",
            "practiceLabel": "Unique Paths - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/unique-paths/description/",
            "youtubeUrl": "https://youtu.be/dZNV9dDvo4g",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/unique-paths/",
            "articleTitle": "Unique Paths | Leetcode 62 | All 4 DP Solutions"
          },
          {
            "id": "dsa-243",
            "sectionId": "dsa-sec-16",
            "order": 243,
            "title": "Grid Unique Paths 2",
            "practiceLabel": "Unique Paths II - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/unique-paths-ii/description/",
            "youtubeUrl": "https://youtu.be/DBqyiEdYTLI",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/unique-paths-ii/",
            "articleTitle": "Unique Paths II | Leetcode 63 | All 4 DP Solutions"
          },
          {
            "id": "dsa-244",
            "sectionId": "dsa-sec-16",
            "order": 244,
            "title": "Minimum path sum in Grid",
            "practiceLabel": "Minimum Path Sum - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/minimum-path-sum/description/",
            "youtubeUrl": "https://youtu.be/oLGfWUt2gFY",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/minimum-path-sum/",
            "articleTitle": "Minimum Path Sum | Leetcode 64 | All 4 DP Solutions"
          },
          {
            "id": "dsa-245",
            "sectionId": "dsa-sec-16",
            "order": 245,
            "title": "Minimum path sum in Triangular Grid",
            "practiceLabel": "Triangle - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/triangle/description/",
            "youtubeUrl": "https://youtu.be/tmEbfHnj5QA",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/triangle/",
            "articleTitle": "Triangle | Leetcode 120 | All 4 DP Solutions"
          },
          {
            "id": "dsa-246",
            "sectionId": "dsa-sec-16",
            "order": 246,
            "title": "Minimum/Maximum Falling Path Sum",
            "practiceLabel": "Minimum Falling Path Sum - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/minimum-falling-path-sum/description/",
            "youtubeUrl": "https://youtu.be/cB8jXLNCN9Y",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/minimum-falling-path-sum/",
            "articleTitle": "Minimum Falling Path Sum | Leetcode 931 | Variable Starting and Ending Points"
          },
          {
            "id": "dsa-247",
            "sectionId": "dsa-sec-16",
            "order": 247,
            "title": "3-d DP : Ninja and his friends",
            "practiceLabel": "Cherry Pickup II - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/cherry-pickup-ii/description/",
            "youtubeUrl": "https://youtu.be/R2wbmFgbQMY",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/cherry-pickup-ii/",
            "articleTitle": "Cherry Pickup II | Leetcode 1463 | Solved using Dynamic Programming"
          }
        ]
      },
      {
        "id": "dsa-sec-16-sub-4",
        "title": "16.4 DP on subsequences",
        "problems": [
          {
            "id": "dsa-248",
            "sectionId": "dsa-sec-16",
            "order": 248,
            "title": "Subset sum equal to target",
            "practiceLabel": "Subset Sum Problem | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/subset-sum-problem-1611555638/1",
            "youtubeUrl": "https://youtu.be/GDG84KrUfUQ",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/subset-sum-problem/",
            "articleTitle": "Subset Sum Problem | Solved using Dynamic Programming"
          },
          {
            "id": "dsa-249",
            "sectionId": "dsa-sec-16",
            "order": 249,
            "title": "Partition Equal Subset Sum",
            "practiceLabel": "Partition Equal Subset Sum - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/partition-equal-subset-sum/description/",
            "youtubeUrl": "https://youtu.be/s57L65SYkHc",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/partition-equal-subset-sum/",
            "articleTitle": "Partition Equal Subset Sum | Leetcode 416"
          },
          {
            "id": "dsa-250",
            "sectionId": "dsa-sec-16",
            "order": 250,
            "title": "Partition Set Into 2 Subsets With Min Absolute Sum Diff",
            "practiceLabel": "Minimum sum partition | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/minimum-sum-partition3317/1",
            "youtubeUrl": "https://youtu.be/hc_PlkbISfM",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/minimum-sum-partition/",
            "articleTitle": "Minimum sum partition | Solved using Tabulation in Python"
          },
          {
            "id": "dsa-251",
            "sectionId": "dsa-sec-16",
            "order": 251,
            "title": "Count Subsets with Sum K",
            "practiceLabel": "Perfect Sum Problem | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/perfect-sum-problem5633/1",
            "youtubeUrl": "https://youtu.be/-OdBMAZS4hY",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/perfect-sum-problem/",
            "articleTitle": "Perfect Sum Problem | All 4 DP Solutions in Python"
          },
          {
            "id": "dsa-252",
            "sectionId": "dsa-sec-16",
            "order": 252,
            "title": "Count Partitions with Given Difference",
            "practiceLabel": "Partitions with Given Difference | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/partitions-with-given-difference/1",
            "youtubeUrl": "https://youtu.be/4EaT73nr62w",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/partitions-with-given-difference/",
            "articleTitle": "Partitions with Given Difference | Optimal Solution"
          },
          {
            "id": "dsa-253",
            "sectionId": "dsa-sec-16",
            "order": 253,
            "title": "0/1 Knapsack",
            "practiceLabel": "0 - 1 Knapsack Problem | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1",
            "youtubeUrl": "https://youtu.be/pqL1iTVUyes",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/0-1-knapsack-problem/",
            "articleTitle": "0 - 1 Knapsack Problem | 5 DP Solutions in Python"
          }
        ]
      },
      {
        "id": "dsa-sec-16-sub-5",
        "title": "16.5 DP on Strings",
        "problems": [
          {
            "id": "dsa-254",
            "sectionId": "dsa-sec-16",
            "order": 254,
            "title": "Longest Common Subsequence",
            "practiceLabel": "Longest Common Subsequence - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/longest-common-subsequence/description/",
            "youtubeUrl": "https://youtu.be/GLlFa1Lo73c",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/longest-common-subsequence/",
            "articleTitle": "Longest Common Subsequence | Leetcode 1143 | All DP Approach"
          },
          {
            "id": "dsa-255",
            "sectionId": "dsa-sec-16",
            "order": 255,
            "title": "Print Longest Common Subsequence",
            "practiceLabel": "Print all LCS sequences | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/print-all-lcs-sequences3413/1",
            "youtubeUrl": "https://youtu.be/Qv0ZXe2L90I",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/print-the-longest-common-subsequence/",
            "articleTitle": "Print the Longest Common Subsequence | Build Table, Then Reconstruct"
          },
          {
            "id": "dsa-256",
            "sectionId": "dsa-sec-16",
            "order": 256,
            "title": "Longest Common Substring",
            "practiceLabel": "Longest Common Substring | Practice | GeeksforGeeks",
            "practiceUrl": "https://www.geeksforgeeks.org/problems/longest-common-substring1452/1",
            "youtubeUrl": "https://youtu.be/dsARpzWOtxs",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/longest-common-substring/",
            "articleTitle": "Longest Common Substring | Solved using Tabulation"
          },
          {
            "id": "dsa-257",
            "sectionId": "dsa-sec-16",
            "order": 257,
            "title": "Longest Palindromic Subsequence",
            "practiceLabel": "Longest Palindromic Subsequence - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/longest-palindromic-subsequence/description/",
            "youtubeUrl": "https://youtu.be/RXsA5vYlPX8",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/longest-palindromic-subsequence/",
            "articleTitle": "Longest Palindromic Subsequence | Leetcode 516"
          },
          {
            "id": "dsa-258",
            "sectionId": "dsa-sec-16",
            "order": 258,
            "title": "Minimum insertions to make string palindrome",
            "practiceLabel": "Minimum Insertion Steps to Make a String Palindrome - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/description/",
            "youtubeUrl": "https://youtu.be/790o950eDMI",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/minimum-insertion-steps-to-make-a-string-palindrome/",
            "articleTitle": "Minimum Insertion Steps to Make a String Palindrome | Leetcode 1312"
          },
          {
            "id": "dsa-259",
            "sectionId": "dsa-sec-16",
            "order": 259,
            "title": "Minimum Insertions/Deletions to Convert String",
            "practiceLabel": "Delete Operation for Two Strings - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/delete-operation-for-two-strings/description/",
            "youtubeUrl": "https://youtu.be/ZHUE1OR2ek8",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/delete-operation-for-two-strings/",
            "articleTitle": "Delete Operation for Two Strings | Leetcode 583"
          }
        ]
      },
      {
        "id": "dsa-sec-16-sub-6",
        "title": "16.6 DP on Stocks",
        "problems": [
          {
            "id": "dsa-260",
            "sectionId": "dsa-sec-16",
            "order": 260,
            "title": "Best Time to Buy and Sell Stock",
            "practiceLabel": "Best Time to Buy and Sell Stock - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/description/",
            "youtubeUrl": null,
            "youtubeNote": "Already Done in Arrays Section",
            "articleUrl": null,
            "articleTitle": null
          },
          {
            "id": "dsa-261",
            "sectionId": "dsa-sec-16",
            "order": 261,
            "title": "Buy and Sell Stock - II",
            "practiceLabel": "Best Time to Buy and Sell Stock II - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/description/",
            "youtubeUrl": "https://youtu.be/QE6tM6NXMRw",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/best-time-to-buy-and-sell-stock-ii/",
            "articleTitle": "Best Time to Buy and Sell Stock II | Leetcode 122 | Recursion to Tabulation"
          },
          {
            "id": "dsa-262",
            "sectionId": "dsa-sec-16",
            "order": 262,
            "title": "Buy and Sell Stocks III",
            "practiceLabel": "Best Time to Buy and Sell Stock III - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/description/",
            "youtubeUrl": "https://youtu.be/nKhfbZOz1aQ",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/best-time-to-buy-and-sell-stock-iii/",
            "articleTitle": "Best Time to Buy and Sell Stock III | Leetcode 123 | Dynamic Programming Solution"
          },
          {
            "id": "dsa-263",
            "sectionId": "dsa-sec-16",
            "order": 263,
            "title": "Buy and Stock Sell IV",
            "practiceLabel": "Best Time to Buy and Sell Stock IV - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/description/",
            "youtubeUrl": "https://youtu.be/JBShufRNGzw",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/best-time-to-buy-and-sell-stock-iv/",
            "articleTitle": "Best Time to Buy and Sell Stock IV | Leetcode 188 | Recursion to Tabulation Approach"
          }
        ]
      }
    ]
  },
  {
    "id": "dsa-sec-17",
    "number": 17,
    "title": "17. Tries",
    "subsections": [
      {
        "id": "dsa-sec-17-sub-1",
        "title": "17.1 Introduction and Problems",
        "problems": [
          {
            "id": "dsa-264",
            "sectionId": "dsa-sec-17",
            "order": 264,
            "title": "Implement TRIE | INSERT | SEARCH | STARTSWITH",
            "practiceLabel": "Implement Trie (Prefix Tree) - LeetCode",
            "practiceUrl": "https://leetcode.com/problems/implement-trie-prefix-tree/description/",
            "youtubeUrl": "https://youtu.be/qKFGIJLE3mA",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/implement-trie-prefix-tree/",
            "articleTitle": "Implement Trie (Prefix Tree) | Leetcode 208 | Efficient String Data Structure"
          },
          {
            "id": "dsa-265",
            "sectionId": "dsa-sec-17",
            "order": 265,
            "title": "Implement Trie - 2 (Prefix Tree)",
            "practiceLabel": "Implement Trie ll - Naukri Code 360",
            "practiceUrl": "https://www.naukri.com/code360/problems/implement-trie_1387095",
            "youtubeUrl": "https://youtu.be/9gDAwZzJnZ4",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/implement-trie-ll/",
            "articleTitle": "Implement Trie ll | Full Trie with Insert, Count, and Erase"
          },
          {
            "id": "dsa-266",
            "sectionId": "dsa-sec-17",
            "order": 266,
            "title": "Longest String with All Prefixes",
            "practiceLabel": "Complete String - Naukri Code 360",
            "practiceUrl": "https://www.naukri.com/code360/problems/complete-string_2687860",
            "youtubeUrl": "https://youtu.be/nTzyGe6s0SU",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/complete-string/",
            "articleTitle": "Complete String \u2013 Trie Based Solution"
          },
          {
            "id": "dsa-267",
            "sectionId": "dsa-sec-17",
            "order": 267,
            "title": "Number of Distinct Substrings in a String",
            "practiceLabel": "Count Distinct Substrings - Naukri Code 360",
            "practiceUrl": "https://www.naukri.com/code360/problems/count-distinct-substrings_985292",
            "youtubeUrl": "https://youtu.be/f9PKrK0pqOo",
            "youtubeNote": null,
            "articleUrl": "https://codeanddebug.in/blog/count-distinct-substrings/",
            "articleTitle": "Count Distinct Substrings \u2013 Brute Force and Trie Approaches"
          }
        ]
      }
    ]
  }
];

export const ALL_DSA_PROBLEMS: DsaProblem[] = DSA_SECTIONS.flatMap((section) =>
  section.subsections.flatMap((sub) => sub.problems),
);
