// questions.js
const questions = [
  {
    question: "Which of the following statements creates an infinite loop?",
    answer: [
      { text: "for i in range(10)", correct: false },
      { text: "while True", correct: true },
      { text: "for i in [0]", correct: false },
      { text: "while i < 10", correct: false }
    ]
  },
  {
    question: "In a nested loop, how many times will the inner loop execute if the outer loop runs 3 times and the inner loop runs 2 times?",
    answer: [
      { text: "3", correct: false },
      { text: "2", correct: false },
      { text: "5", correct: false },
      { text: "6", correct: true }
    ]
  },
  {
    question: `x = 0
while x < 5:
    if x == 3:
        break
    x += 1
print(x)`,
    answer: [
      { text: "1", correct: false },
      { text: "3", correct: true },
      { text: "5", correct: false },
      { text: "0", correct: false }
    ]
  },
  {
    question: "How do you access the value associated with the key 'name' in the following dictionary? my_dict = {'name': 'Alice', 'age': 25}",
    answer: [
      { text: "my_dict['name']", correct: false },
      { text: "my_dict.name", correct: false },
      { text: "my_dict.get('name')", correct: false },
      { text: "Both A and C", correct: true }
    ]
  },
  {
    question: `for i in range(3):
    for j in range(i):
        print(j)
    print()`,
    answer: [
      { text: "0\n01", correct: false },
      { text: "0\n01\n012", correct: true },
      { text: "Error", correct: false },
      { text: "1\n0", correct: false }
    ]
  },
  {
    question: "What is the purpose of the pass statement in Python?",
    answer: [
      { text: "To do nothing, acting as a placeholder", correct: true },
      { text: "To skip the current iteration", correct: false },
      { text: "To exit a loop", correct: false },
      { text: "To raise an exception", correct: false }
    ]
  },
  {
    question: "How do you merge two dictionaries in Python 3.9 and later?",
    answer: [
      { text: "dict1.update(dict2)", correct: false },
      { text: "dict1.merge(dict2)", correct: false },
      { text: "dict1 | dict2", correct: true },
      { text: "dict1 + dict2", correct: false }
    ]
  },
  {
    question: `my_dict = {"name": "Bob", "age": 30}
my_dict["city"] = "New York"
print(my_dict)`,
    answer: [
      { text: '{"name": "Bob", "age": 30}', correct: false },
      { text: '{"name": "Bob", "age": 30, "city": "New York"}', correct: true },
      { text: '{"city": "New York"}', correct: false },
      { text: "Error", correct: false }
    ]
  },
  {
    question: "What happens if break is used inside a nested loop?",
    answer: [
      { text: "It breaks only the inner loop", correct: true },
      { text: "It breaks both the inner and outer loops", correct: false },
      { text: "It raises an error", correct: false },
      { text: "It continues the outer loop", correct: false }
    ]
  },
  {
    question: "Which of the following is not a valid way to initialize a set?",
    answer: [
      { text: "set([1, 2, 3])", correct: false },
      { text: "{1, 2, 3}", correct: false },
      { text: "{1: 'one', 2: 'two'}", correct: true },
      { text: "set()", correct: false }
    ]
  }
];
