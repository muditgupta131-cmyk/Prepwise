// Default Subject Practice Quizzes Dataset
// Contains ready-to-practice MCQs for Python, FEE, Java, C, and Statistics

export const subjectQuizzes = {
  python: {
    title: "Python Programming",
    icon: "terminal",
    category: "Programming Language",
    description: "Practice Data Structures, Functions, List Comprehensions, and Control Flow.",
    questions: [
      {
        question: "Which of the following data types is immutable in Python?",
        options: ["List", "Dictionary", "Tuple", "Set"],
        answer: "Tuple",
        explanation: "Tuples in Python are immutable, meaning their elements cannot be changed after creation."
      },
      {
        question: "What will be the output of len({'a': 1, 'b': 2, 'c': 3})?",
        options: ["1", "2", "3", "6"],
        answer: "3",
        explanation: "The len() function returns the total number of key-value pairs in a Python dictionary."
      },
      {
        question: "How do you start a function definition in Python?",
        options: ["function myFunc():", "def myFunc():", "create myFunc():", "func myFunc():"],
        answer: "def myFunc():",
        explanation: "The 'def' keyword is used to define functions in Python."
      },
      {
        question: "Which keyword is used for exception handling in Python?",
        options: ["try / except", "try / catch", "do / handle", "error / catch"],
        answer: "try / except",
        explanation: "Python uses 'try' and 'except' blocks for exception handling."
      },
      {
        question: "What is the output of print(2 ** 3)?",
        options: ["6", "8", "9", "5"],
        answer: "8",
        explanation: "The ** operator in Python represents exponentiation (2 raised to the power 3 = 8)."
      }
    ]
  },

  fee: {
    title: "Frontend Engineering (FEE)",
    icon: "bolt",
    category: "Web Development",
    description: "Test HTML5 semantics, CSS Flexbox/Grid, ES6+ JavaScript, and React fundamentals.",
    questions: [
      {
        question: "Which HTML5 semantic element should be used for main navigation links?",
        options: ["<navigation>", "<nav>", "<menu>", "<header>"],
        answer: "<nav>",
        explanation: "The <nav> semantic tag is designated specifically for primary navigation links in HTML5."
      },
      {
        question: "In CSS Flexbox, which property aligns items along the main axis?",
        options: ["align-items", "justify-content", "align-content", "flex-direction"],
        answer: "justify-content",
        explanation: "justify-content distributes flex items along the main axis of a flex container."
      },
      {
        question: "What does the JS array method .map() return?",
        options: ["A single value", "A boolean", "A new array with transformed elements", "Undefined"],
        answer: "A new array with transformed elements",
        explanation: ".map() creates and returns a new array populated with the results of calling a function on every element."
      },
      {
        question: "Which React hook is used to declare state variables in functional components?",
        options: ["useContext", "useReducer", "useState", "useRef"],
        answer: "useState",
        explanation: "useState is the React built-in hook used to store and update local component state."
      },
      {
        question: "How do you pass data from a parent component to a child component in React?",
        options: ["Using State", "Using Props", "Using LocalStorage", "Using Redux"],
        answer: "Using Props",
        explanation: "Props are read-only properties passed down from parent components to child components."
      }
    ]
  },

  java: {
    title: "Java Programming",
    icon: "coffee",
    category: "Object-Oriented Language",
    description: "Master OOP principles, Inheritance, Polymorphism, and JVM Memory Architecture.",
    questions: [
      {
        question: "Which OOP principle allows a subclass to provide a specific implementation of a method defined in its superclass?",
        options: ["Encapsulation", "Method Overriding", "Abstraction", "Interface"],
        answer: "Method Overriding",
        explanation: "Method Overriding enables a child class to override the implementation of a parent class method."
      },
      {
        question: "Which keyword is used to prevent a class from being inherited in Java?",
        options: ["static", "abstract", "final", "private"],
        answer: "final",
        explanation: "Declaring a class as 'final' prevents other classes from extending or inheriting from it."
      },
      {
        question: "What is the entry point method signature for a standalone Java application?",
        options: [
          "public static void main(String[] args)",
          "public void main(String args)",
          "static main(String[] args)",
          "public static int main(String[] args)"
        ],
        answer: "public static void main(String[] args)",
        explanation: "Java Virtual Machine (JVM) looks for 'public static void main(String[] args)' to launch execution."
      },
      {
        question: "Which memory region in Java stores objects created with the 'new' keyword?",
        options: ["Stack Memory", "Heap Memory", "Method Area", "Register"],
        answer: "Heap Memory",
        explanation: "All objects and instance variables created at runtime in Java are allocated in Heap Memory."
      },
      {
        question: "Which collection class allows unique elements only in Java?",
        options: ["ArrayList", "LinkedList", "HashSet", "Vector"],
        answer: "HashSet",
        explanation: "HashSet implements the Set interface, which prohibits duplicate elements."
      }
    ]
  },

  c: {
    title: "C Programming",
    icon: "memory",
    category: "Low-Level System Language",
    description: "Practice Pointers, Dynamic Memory (malloc/free), Structs, and Compiler Directives.",
    questions: [
      {
        question: "Which operator is used to get the memory address of a variable in C?",
        options: ["*", "&", "->", "%"],
        answer: "&",
        explanation: "The address-of operator '&' returns the memory address of a variable in C."
      },
      {
        question: "Which function in <stdlib.h> allocates dynamic memory on the Heap without initializing it to zero?",
        options: ["calloc()", "malloc()", "realloc()", "free()"],
        answer: "malloc()",
        explanation: "malloc() allocates specified bytes of memory on the Heap and returns a void pointer."
      },
      {
        question: "What is the size of 'char' data type in standard C?",
        options: ["1 Byte", "2 Bytes", "4 Bytes", "8 Bytes"],
        answer: "1 Byte",
        explanation: "In standard C, a char data type occupies exactly 1 Byte (8 bits) of memory."
      },
      {
        question: "Which C keyword is used to define custom compound data structures?",
        options: ["union", "struct", "class", "typedef"],
        answer: "struct",
        explanation: "The 'struct' keyword groups variables of different data types into a single unit."
      },
      {
        question: "What value does main() return to signal successful execution to the operating system?",
        options: ["-1", "0", "1", "NULL"],
        answer: "0",
        explanation: "Returning 0 from main() signals to the operating system that the program executed cleanly."
      }
    ]
  },

  statistics: {
    title: "Statistics & Probability",
    icon: "bar_chart",
    category: "Data Science & Mathematics",
    description: "Understand Mean, Median, Standard Deviation, Probability Distributions, and Hypothesis Testing.",
    questions: [
      {
        question: "What measure of central tendency is calculated by adding all values and dividing by the count?",
        options: ["Median", "Mode", "Mean", "Variance"],
        answer: "Mean",
        explanation: "The arithmetic Mean is the sum of all observation values divided by the total number of observations."
      },
      {
        question: "In a standard Normal Distribution, what are the Mean and Standard Deviation values?",
        options: ["Mean = 0, SD = 1", "Mean = 1, SD = 0", "Mean = 100, SD = 15", "Mean = 0, SD = 0"],
        answer: "Mean = 0, SD = 1",
        explanation: "A standard Normal Distribution (Z-distribution) has a Mean of 0 and a Standard Deviation of 1."
      },
      {
        question: "What is the probability of getting an even number when rolling a fair 6-sided die?",
        options: ["1/6", "1/3", "1/2", "2/3"],
        answer: "1/2",
        explanation: "Even numbers are 2, 4, 6 (3 outcomes out of 6 possible). 3/6 = 1/2 = 0.5."
      },
      {
        question: "Which statistical measure indicates the spread or dispersion of a dataset relative to its mean?",
        options: ["Correlation", "Standard Deviation", "Percentile", "Mode"],
        answer: "Standard Deviation",
        explanation: "Standard Deviation measures the average distance of data points from their mean."
      },
      {
        question: "What does a P-value less than 0.05 typically indicate in Hypothesis Testing?",
        options: [
          "Accept the Null Hypothesis",
          "Reject the Null Hypothesis (Statistically Significant)",
          "The data is invalid",
          "No conclusion can be drawn"
        ],
        answer: "Reject the Null Hypothesis (Statistically Significant)",
        explanation: "A P-value < 0.05 indicates strong evidence against the Null Hypothesis, leading to its rejection."
      }
    ]
  }
};
