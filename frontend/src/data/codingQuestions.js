const codingQuestions = [
  {
  id: 1,
  title: "Two Sum",
  difficulty: "Easy",
  topic: "Array",

  description:
    "Given an array of integers nums and an integer target, return indices of two numbers such that they add up to target.",

  example: `Input:
nums=[2,7,11,15]
target=9

Output:
[0,1]`,

  constraints:
    "2 <= nums.length <= 10000",

  sampleInput: `2 7 11 15
9`,

  expectedOutput: `[0,1]`,

  hint:
    "Use a HashMap to store previously visited values.",

  solution: `HashMap<Integer,Integer> map=new HashMap<>();

for(int i=0;i<nums.length;i++){

int diff=target-nums[i];

if(map.containsKey(diff))

return new int[]{map.get(diff),i};

map.put(nums[i],i);

}`
}
];

export default codingQuestions;