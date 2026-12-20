import { Lesson, QuizQuestion, Track, TrackId } from '../types';

export const DESKTOP_WALLPAPER_URL = '/src/assets/images/desktop_wallpaper_1797735032735.jpg';
export const HERO_WORKSPACE_URL = '/src/assets/images/hero_workspace_coding_1797735034285.jpg';

export const TRACKS: Track[] = [
  {
    id: 'javascript',
    title: 'JavaScript Foundations',
    shortTitle: 'JavaScript',
    description:
      'Start from zero. Print output, store values in variables, make decisions, repeat work with loops, and write reusable functions.',
    level: 'Beginner Friendly',
    image: '/src/assets/images/track_javascript_1797735034027.jpg',
    accentColor: '#0067C0',
  },
  {
    id: 'web',
    title: 'Web Structure & Style',
    shortTitle: 'HTML & CSS',
    description:
      'Build real visual interfaces immediately with semantic HTML elements, readable typography, spacing, and modern Flexbox layouts.',
    level: 'Visual & Hands-On',
    image: '/src/assets/images/track_web_1797735032040.jpg',
    accentColor: '#0F7B6C',
  },
  {
    id: 'algorithms',
    title: 'Logic & Algorithms',
    shortTitle: 'Algorithms',
    description:
      'Sharpen how you think like a programmer by working with arrays, searching for values, and solving classic interview-style puzzles.',
    level: 'Core Problem Solving',
    image: '/src/assets/images/track_algorithms_1797735033763.jpg',
    accentColor: '#4F46E5',
  },
];

export const LESSONS: Lesson[] = [
  // ==================== JAVASCRIPT TRACK ====================
  {
    id: 'js-first-output',
    trackId: 'javascript',
    order: 1,
    title: 'Your First Program & Console Output',
    durationMinutes: 5,
    difficulty: 'Beginner',
    xp: 50,
    mode: 'js',
    summary: 'Display text inside the console using console.log() and understand how JavaScript reads lines from top to bottom.',
    concepts: [
      {
        heading: 'How Programs Communicate',
        body: 'Every program executes instructions one line at a time. To inspect what your code is doing, developers use console.log() to print messages into the output console.',
        example: `console.log("Learning to code!");\nconsole.log(2026);`,
      },
      {
        heading: 'Strings Use Quotes',
        body: 'Any text you want JavaScript to treat as words rather than a command must be wrapped in matching quotation marks: double quotes ("...") or single quotes (\'...\').',
      },
    ],
    instructions: [
      'Print "Hello, CodeDesk!" using console.log().',
      'On the next line, print any second message describing what you want to build.',
      'Click Run & Check (or press Ctrl+Enter).',
    ],
    starterCode: `// Print your first greeting below\nconsole.log("Replace me");\n`,
    solutionCode: `console.log("Hello, CodeDesk!");\nconsole.log("I am learning to build desktop and web apps.");\n`,
    hints: [
      'Make sure the capitalization and punctuation match exactly: Hello, CodeDesk!',
      'Call console.log() twice — once for the greeting, and once for your second line.',
    ],
    tests: [
      {
        id: 'logged-greeting',
        label: 'Prints "Hello, CodeDesk!" to the console',
        check: '__logs.some(function(l) { return l.type === "log" && l.text.trim() === "Hello, CodeDesk!"; })',
      },
      {
        id: 'logged-two-lines',
        label: 'Prints at least 2 console output lines',
        check: '__logs.filter(function(l) { return l.type === "log" && l.text.trim().length > 0; }).length >= 2',
      },
    ],
    quickCheck: {
      question: 'Which statement correctly prints text to the console?',
      options: [
        'console.log("Welcome");',
        'console.print(Welcome);',
        'log.console["Welcome"];',
        'print "Welcome";',
      ],
      correctIndex: 0,
      explanation: 'console.log() takes a value inside parentheses. Text strings must be wrapped in matching quotes.',
    },
  },
  {
    id: 'js-variables',
    trackId: 'javascript',
    order: 2,
    title: 'Variables & Basic Data Types',
    durationMinutes: 8,
    difficulty: 'Beginner',
    xp: 60,
    mode: 'js',
    summary: 'Store text, numbers, and true/false values in named containers using const and let.',
    concepts: [
      {
        heading: 'const vs let',
        body: 'Use const for values that should stay the same, and let when you plan to reassign the value later.',
        example: `const appName = "CodeDesk";\nlet score = 0;\nscore = score + 10;`,
      },
      {
        heading: 'Three Core Types',
        body: 'Strings hold text ("Ada"), numbers hold numeric values (42 or 3.14), and booleans hold true or false.',
      },
    ],
    instructions: [
      'Create a const variable named userName holding a non-empty string.',
      'Create a let variable named completedCount initialized to a number greater than 0.',
      'Create a const variable named isLearning set to true.',
      'Log a message using all three values.',
    ],
    starterCode: `// Declare your three variables below\nconst userName = "";\nlet completedCount = 0;\n\n// Add isLearning and print a summary\n`,
    solutionCode: `const userName = "Alex";\nlet completedCount = 2;\nconst isLearning = true;\n\nconsole.log(userName + " completed " + completedCount + " lessons. Active: " + isLearning);\n`,
    hints: [
      'Set userName to your name inside quotes, such as "Alex".',
      'Set completedCount to 1 or higher (no quotes around numbers).',
      'Add const isLearning = true; below completedCount.',
    ],
    tests: [
      {
        id: 'has-username',
        label: 'userName is a non-empty string',
        check: 'typeof userName === "string" && userName.trim().length > 0',
      },
      {
        id: 'has-count',
        label: 'completedCount is a number greater than 0',
        check: 'typeof completedCount === "number" && completedCount > 0',
      },
      {
        id: 'has-bool',
        label: 'isLearning is a boolean equal to true',
        check: 'typeof isLearning === "boolean" && isLearning === true',
      },
      {
        id: 'logged-summary',
        label: 'Prints a message to the console',
        check: '__logs.length >= 1',
      },
    ],
    quickCheck: {
      question: 'When should you prefer let instead of const?',
      options: [
        'When the variable value will be reassigned later',
        'Whenever storing numbers instead of text',
        'Only inside console.log() statements',
        'When you want a value to never change',
      ],
      correctIndex: 0,
      explanation: 'Use let for values that change over time (like a counter or score). Use const by default when the binding stays fixed.',
    },
  },
  {
    id: 'js-conditionals',
    trackId: 'javascript',
    order: 3,
    title: 'Conditionals & Decision Making',
    durationMinutes: 10,
    difficulty: 'Beginner',
    xp: 75,
    mode: 'js',
    summary: 'Teach your code to choose between different paths using if, else if, and else statements.',
    concepts: [
      {
        heading: 'Branching Logic',
        body: 'Programs make decisions by testing conditions that evaluate to true or false. Always check the most specific or highest threshold first.',
        example: `if (temperature > 28) {\n  return "Warm";\n} else if (temperature >= 15) {\n  return "Mild";\n} else {\n  return "Cool";\n}`,
      },
    ],
    instructions: [
      'Complete the function getGrade(score) so it returns:',
      '"A" when score is 90 or higher',
      '"B" when score is 80 to 89',
      '"C" when score is 70 to 79',
      '"Keep Practicing" when score is below 70',
    ],
    starterCode: `function getGrade(score) {\n  if (score >= 90) {\n    return "A";\n  }\n  // Handle B, C, and below 70\n  return "";\n}\n\nconsole.log(getGrade(94));\nconsole.log(getGrade(72));\n`,
    solutionCode: `function getGrade(score) {\n  if (score >= 90) {\n    return "A";\n  } else if (score >= 80) {\n    return "B";\n  } else if (score >= 70) {\n    return "C";\n  } else {\n    return "Keep Practicing";\n  }\n}\n\nconsole.log(getGrade(94));\nconsole.log(getGrade(72));\n`,
    hints: [
      'Use else if (score >= 80) to return "B".',
      'Because 90+ was already handled above it, score >= 80 only matches 80 through 89.',
    ],
    tests: [
      { id: 'grade-a', label: 'getGrade(95) returns "A"', check: 'getGrade(95) === "A"' },
      { id: 'grade-b', label: 'getGrade(84) returns "B"', check: 'getGrade(84) === "B"' },
      { id: 'grade-c', label: 'getGrade(70) returns "C"', check: 'getGrade(70) === "C"' },
      { id: 'grade-low', label: 'getGrade(58) returns "Keep Practicing"', check: 'getGrade(58) === "Keep Practicing"' },
    ],
    quickCheck: {
      question: 'What does the === operator check in JavaScript?',
      options: [
        'Strict equality of both value and type',
        'Assigning a new value to a variable',
        'Whether one number is larger than another',
        'Converting a string into a number',
      ],
      correctIndex: 0,
      explanation: '=== compares both value and data type without implicit type conversion, making conditions predictable.',
    },
  },
  {
    id: 'js-loops',
    trackId: 'javascript',
    order: 4,
    title: 'Loops & Repeating Work',
    durationMinutes: 10,
    difficulty: 'Core',
    xp: 80,
    mode: 'js',
    summary: 'Automate repetitive calculations cleanly using for loops and an accumulator variable.',
    concepts: [
      {
        heading: 'Anatomy of a for Loop',
        body: 'A for loop has three parts separated by semicolons: start value, stopping condition, and step increment.',
        example: `for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}`,
      },
      {
        heading: 'The Accumulator Pattern',
        body: 'Initialize a variable like let total = 0; before the loop, update it on every pass, and return it once the loop completes.',
      },
    ],
    instructions: [
      'Write a function sumUpTo(n) that returns the sum of all integers from 1 through n.',
      'For example, sumUpTo(5) should return 15 (1 + 2 + 3 + 4 + 5).',
      'Handle n = 0 cleanly by returning 0.',
    ],
    starterCode: `function sumUpTo(n) {\n  let total = 0;\n  // Loop from 1 to n and add each number to total\n  \n  return total;\n}\n\nconsole.log("Sum 1..5 =", sumUpTo(5));\n`,
    solutionCode: `function sumUpTo(n) {\n  let total = 0;\n  for (let i = 1; i <= n; i++) {\n    total += i;\n  }\n  return total;\n}\n\nconsole.log("Sum 1..5 =", sumUpTo(5));\n`,
    hints: [
      'Start the loop with for (let i = 1; i <= n; i++).',
      'Inside the loop body, write total = total + i; (or total += i;).',
    ],
    tests: [
      { id: 'sum-5', label: 'sumUpTo(5) returns 15', check: 'sumUpTo(5) === 15' },
      { id: 'sum-10', label: 'sumUpTo(10) returns 55', check: 'sumUpTo(10) === 55' },
      { id: 'sum-0', label: 'sumUpTo(0) returns 0', check: 'sumUpTo(0) === 0' },
      { id: 'sum-100', label: 'sumUpTo(100) returns 5050', check: 'sumUpTo(100) === 5050' },
    ],
    quickCheck: {
      question: 'How many times will this loop execute?',
      code: 'for (let i = 0; i < 4; i++) {\n  console.log(i);\n}',
      options: ['4 times (0, 1, 2, 3)', '5 times (0, 1, 2, 3, 4)', '3 times (1, 2, 3)', 'Infinite loop'],
      correctIndex: 0,
      explanation: 'i begins at 0 and runs while i < 4. When i reaches 4, the loop stops.',
    },
  },
  {
    id: 'js-functions',
    trackId: 'javascript',
    order: 5,
    title: 'Writing Reusable Functions',
    durationMinutes: 12,
    difficulty: 'Core',
    xp: 90,
    mode: 'js',
    summary: 'Package logic into clean functions with parameters and return values so you can reuse work anywhere.',
    concepts: [
      {
        heading: 'Inputs & Outputs',
        body: 'Parameters act like local variables supplied when someone calls your function. Use return to send the computed result back to the caller.',
        example: `function greet(name) {\n  return "Hello, " + name + "!";\n}\nconst message = greet("Sam");`,
      },
      {
        heading: 'Return vs console.log',
        body: 'console.log() only displays text on screen. return actually hands a value back so other code can store or test it.',
      },
    ],
    instructions: [
      'Write a function celsiusToFahrenheit(c) that converts Celsius to Fahrenheit.',
      'Formula: (c * 9) / 5 + 32',
      'Return the converted number directly.',
    ],
    starterCode: `function celsiusToFahrenheit(c) {\n  // Return the Fahrenheit value\n  \n}\n\nconsole.log("0°C =", celsiusToFahrenheit(0), "°F");\nconsole.log("100°C =", celsiusToFahrenheit(100), "°F");\n`,
    solutionCode: `function celsiusToFahrenheit(c) {\n  return (c * 9) / 5 + 32;\n}\n\nconsole.log("0°C =", celsiusToFahrenheit(0), "°F");\nconsole.log("100°C =", celsiusToFahrenheit(100), "°F");\n`,
    hints: [
      'Multiply c by 9, divide by 5, then add 32.',
      'Remember to use the return keyword so the test runner receives the number.',
    ],
    tests: [
      { id: 'c-0', label: 'celsiusToFahrenheit(0) returns 32', check: 'celsiusToFahrenheit(0) === 32' },
      { id: 'c-100', label: 'celsiusToFahrenheit(100) returns 212', check: 'celsiusToFahrenheit(100) === 212' },
      { id: 'c-25', label: 'celsiusToFahrenheit(25) returns 77', check: 'celsiusToFahrenheit(25) === 77' },
      { id: 'c-neg', label: 'celsiusToFahrenheit(-40) returns -40', check: 'celsiusToFahrenheit(-40) === -40' },
    ],
    quickCheck: {
      question: 'What does a function return if it has no return statement?',
      options: ['undefined', 'null', '0', 'An empty string ""'],
      correctIndex: 0,
      explanation: 'In JavaScript, any function that finishes without hitting a return statement automatically returns undefined.',
    },
  },

  // ==================== HTML & CSS TRACK ====================
  {
    id: 'web-headings',
    trackId: 'web',
    order: 1,
    title: 'Semantic Headings & Paragraphs',
    durationMinutes: 6,
    difficulty: 'Beginner',
    xp: 55,
    mode: 'html',
    summary: 'Structure a readable webpage using semantic HTML tags like <h1>, <h2>, and <p>.',
    concepts: [
      {
        heading: 'Meaning Over Appearance',
        body: 'HTML describes the structure of content. Use one <h1> for the main page title, <h2> for section headings, and <p> for body copy.',
        example: `<h1>Welcome</h1>\n<p>This is my first webpage.</p>`,
      },
    ],
    instructions: [
      'Add a main <h1> heading describing your app or profile.',
      'Add an <h2> subheading for a section such as "About Me".',
      'Include at least two <p> paragraphs of body text.',
    ],
    starterCode: `<!-- Build your first structured document -->\n<h1>My Coding Journal</h1>\n<p>Starting from scratch and learning HTML structure.</p>\n`,
    solutionCode: `<h1>My Coding Journal</h1>\n<p>Starting from scratch and learning semantic HTML structure step by step.</p>\n<h2>What I Am Building</h2>\n<p>A personal desktop dashboard to track my programming exercises and quizzes.</p>\n`,
    hints: [
      'Add an <h2>...</h2> element below your first paragraph.',
      'Add a second <p>...</p> element right after your <h2>.',
    ],
    tests: [
      { id: 'has-h1', label: 'Contains a non-empty <h1> heading', check: 'Boolean(document.querySelector("h1") && document.querySelector("h1").textContent.trim().length > 0)' },
      { id: 'has-h2', label: 'Contains a non-empty <h2> subheading', check: 'Boolean(document.querySelector("h2") && document.querySelector("h2").textContent.trim().length > 0)' },
      { id: 'has-two-p', label: 'Contains at least two <p> paragraphs', check: 'document.querySelectorAll("p").length >= 2' },
    ],
    quickCheck: {
      question: 'Which HTML element represents the top-level heading of a page?',
      options: ['<h1>', '<head>', '<title>', '<p>'],
      correctIndex: 0,
      explanation: '<h1> defines the primary visible heading inside the document body. <title> sets the browser tab text.',
    },
  },
  {
    id: 'web-lists-links',
    trackId: 'web',
    order: 2,
    title: 'Lists & Interactive Links',
    durationMinutes: 8,
    difficulty: 'Beginner',
    xp: 65,
    mode: 'html',
    summary: 'Organize items neatly with unordered lists (<ul>) and connect resources with anchor links (<a>).',
    concepts: [
      {
        heading: 'Grouping Items with Lists',
        body: 'An unordered list wraps <li> items inside a <ul> parent. Every list item belongs inside <ul> or <ol>.',
        example: `<ul>\n  <li>Read the docs</li>\n  <li>Practice daily</li>\n</ul>`,
      },
      {
        heading: 'Clickable Anchor Links',
        body: 'Use the href attribute on <a> to specify where the link points.',
      },
    ],
    instructions: [
      'Create a <ul> containing at least 3 <li> items representing your coding goals.',
      'Add an <a> link element with a valid href attribute starting with https:// or #.',
    ],
    starterCode: `<h2>My Learning Goals</h2>\n<ul>\n  <li>Understand variables and loops</li>\n</ul>\n\n<!-- Add two more list items and a link below -->\n`,
    solutionCode: `<h2>My Learning Goals</h2>\n<ul>\n  <li>Understand variables and loops</li>\n  <li>Build clean HTML and CSS layouts</li>\n  <li>Solve classic algorithm puzzles</li>\n</ul>\n<p><a href="#roadmap">View full roadmap</a></p>\n`,
    hints: [
      'Add two more <li>...</li> elements inside the <ul> tag.',
      'Add <a href="https://example.com">Learn more</a> below the list.',
    ],
    tests: [
      { id: 'has-ul', label: 'Contains a <ul> list with at least 3 <li> items', check: 'document.querySelectorAll("ul > li").length >= 3' },
      { id: 'has-link', label: 'Includes an <a> link with an href attribute', check: 'Boolean(document.querySelector("a[href]") && document.querySelector("a[href]").getAttribute("href").trim().length > 0)' },
    ],
    quickCheck: {
      question: 'Which attribute defines the destination URL of an <a> link?',
      options: ['href', 'src', 'link', 'url'],
      correctIndex: 0,
      explanation: 'href stands for Hypertext Reference and tells the browser where an anchor tag navigates.',
    },
  },
  {
    id: 'web-css-box',
    trackId: 'web',
    order: 3,
    title: 'CSS Styling, Padding & Contrast',
    durationMinutes: 10,
    difficulty: 'Core',
    xp: 75,
    mode: 'html',
    summary: 'Style a clean card surface with background colors, rounded corners, borders, and comfortable inner padding.',
    concepts: [
      {
        heading: 'The CSS Box Model',
        body: 'Every element on a page is a rectangular box made of content, padding (space inside), border, and margin (space outside).',
        example: `.card {\n  padding: 20px;\n  border: 1px solid #d1d5db;\n  border-radius: 10px;\n  background: #f8fafc;\n}`,
      },
    ],
    instructions: [
      'Style the .card element inside the <style> tag.',
      'Give .card at least 16px of padding.',
      'Add a border-radius greater than 0px.',
      'Change the button background color to a dark blue such as #0067c0 with white text.',
    ],
    starterCode: `<style>\n  .card {\n    border: 1px solid #cbd5e1;\n    /* Add padding and border-radius */\n  }\n  .cta {\n    border: none;\n    padding: 10px 18px;\n    border-radius: 6px;\n    /* Set background and text color */\n  }\n</style>\n\n<div class="card">\n  <h3>Windows App Starter</h3>\n  <p>Clean typography and breathing room make interfaces effortless to read.</p>\n  <button class="cta">Open Lesson</button>\n</div>\n`,
    solutionCode: `<style>\n  .card {\n    border: 1px solid #cbd5e1;\n    background: #f8fafc;\n    padding: 24px;\n    border-radius: 12px;\n  }\n  .cta {\n    border: none;\n    padding: 10px 18px;\n    border-radius: 6px;\n    background: #0067c0;\n    color: #ffffff;\n    font-weight: 600;\n  }\n</style>\n\n<div class="card">\n  <h3>Windows App Starter</h3>\n  <p>Clean typography and breathing room make interfaces effortless to read.</p>\n  <button class="cta">Open Lesson</button>\n</div>\n`,
    hints: [
      'Inside .card, add padding: 20px; and border-radius: 12px;.',
      'Inside .cta, add background-color: #0067c0; and color: #ffffff;.',
    ],
    tests: [
      { id: 'card-padding', label: '.card has at least 16px padding', check: 'parseFloat(getComputedStyle(document.querySelector(".card")).paddingTop) >= 16' },
      { id: 'card-radius', label: '.card has rounded corners (border-radius > 0)', check: 'parseFloat(getComputedStyle(document.querySelector(".card")).borderTopLeftRadius) > 0' },
      { id: 'btn-bg', label: '.cta button has a custom background color', check: 'getComputedStyle(document.querySelector(".cta")).backgroundColor !== "rgba(0, 0, 0, 0)" && getComputedStyle(document.querySelector(".cta")).backgroundColor !== "rgb(239, 239, 239)"' },
    ],
    quickCheck: {
      question: 'What is the difference between padding and margin?',
      options: [
        'Padding is space inside the border; margin is space outside the border',
        'Margin is inside the border; padding is outside the border',
        'Padding only works on text elements',
        'Margin changes font size while padding changes borders',
      ],
      correctIndex: 0,
      explanation: 'Padding expands the inner breathing room between content and border; margin pushes neighboring elements away.',
    },
  },
  {
    id: 'web-flexbox',
    trackId: 'web',
    order: 4,
    title: 'Flexbox Layout Alignment',
    durationMinutes: 12,
    difficulty: 'Core',
    xp: 90,
    mode: 'html',
    summary: 'Arrange sibling cards side by side with equal spacing using display: flex and gap.',
    concepts: [
      {
        heading: 'One-Dimensional Layouts with Flex',
        body: 'Setting display: flex on a parent container turns its direct children into flexible columns in a row. Add gap to keep clean, consistent spacing without manual margins.',
        example: `.row {\n  display: flex;\n  gap: 16px;\n}`,
      },
    ],
    instructions: [
      'Update .toolbar to use display: flex.',
      'Add gap: 12px (or larger) between the .tile items.',
      'Add align-items: center or justify-content: space-between so items align cleanly.',
    ],
    starterCode: `<style>\n  .toolbar {\n    padding: 16px;\n    background: #f1f5f9;\n    border-radius: 10px;\n    /* Turn .toolbar into a flex container with gap */\n  }\n  .tile {\n    flex: 1;\n    background: #ffffff;\n    border: 1px solid #e2e8f0;\n    border-radius: 8px;\n    padding: 14px;\n    font-weight: 600;\n    text-align: center;\n  }\n</style>\n\n<div class="toolbar">\n  <div class="tile">HTML</div>\n  <div class="tile">CSS</div>\n  <div class="tile">JavaScript</div>\n</div>\n`,
    solutionCode: `<style>\n  .toolbar {\n    display: flex;\n    gap: 12px;\n    align-items: center;\n    justify-content: space-between;\n    padding: 16px;\n    background: #f1f5f9;\n    border-radius: 10px;\n  }\n  .tile {\n    flex: 1;\n    background: #ffffff;\n    border: 1px solid #e2e8f0;\n    border-radius: 8px;\n    padding: 14px;\n    font-weight: 600;\n    text-align: center;\n  }\n</style>\n\n<div class="toolbar">\n  <div class="tile">HTML</div>\n  <div class="tile">CSS</div>\n  <div class="tile">JavaScript</div>\n</div>\n`,
    hints: [
      'Add display: flex; inside the .toolbar rule.',
      'Add gap: 12px; so the three tiles have crisp spacing between them.',
    ],
    tests: [
      { id: 'is-flex', label: '.toolbar uses display: flex', check: 'getComputedStyle(document.querySelector(".toolbar")).display === "flex"' },
      { id: 'has-gap', label: '.toolbar has a gap of at least 12px', check: 'parseFloat(getComputedStyle(document.querySelector(".toolbar")).columnGap || getComputedStyle(document.querySelector(".toolbar")).gap) >= 12' },
      { id: 'three-tiles', label: 'Contains 3 .tile items', check: 'document.querySelectorAll(".toolbar .tile").length >= 3' },
    ],
    quickCheck: {
      question: 'Which property adds uniform spacing directly between flex items?',
      options: ['gap', 'padding', 'border-spacing', 'line-height'],
      correctIndex: 0,
      explanation: 'gap adds clean spacing solely between adjacent flex (or grid) children without pushing the outer edges.',
    },
  },

  // ==================== ALGORITHMS TRACK ====================
  {
    id: 'algo-arrays',
    trackId: 'algorithms',
    order: 1,
    title: 'Filtering & Transforming Arrays',
    durationMinutes: 10,
    difficulty: 'Core',
    xp: 85,
    mode: 'js',
    summary: 'Work with lists of values by selecting matching items with filter() and returning a new clean array.',
    concepts: [
      {
        heading: 'Arrays Keep Ordered Lists',
        body: 'An array stores multiple values inside square brackets, indexed starting at 0. Built-in methods like .filter() let you extract items without mutating the original array.',
        example: `const nums = [1, 2, 3, 4, 5, 6];\nconst evens = nums.filter((n) => n % 2 === 0);`,
      },
    ],
    instructions: [
      'Complete getPositiveEven(numbers) to return a new array containing only numbers that are BOTH greater than 0 AND even.',
      'Preserve the original order of items.',
    ],
    starterCode: `function getPositiveEven(numbers) {\n  // Return only numbers > 0 that are divisible by 2\n  return [];\n}\n\nconsole.log(getPositiveEven([-4, 0, 1, 2, 5, 8, -2, 10]));\n`,
    solutionCode: `function getPositiveEven(numbers) {\n  return numbers.filter((n) => n > 0 && n % 2 === 0);\n}\n\nconsole.log(getPositiveEven([-4, 0, 1, 2, 5, 8, -2, 10]));\n`,
    hints: [
      'A number is even when n % 2 === 0.',
      'Combine both checks with &&: n > 0 && n % 2 === 0.',
    ],
    tests: [
      {
        id: 'mixed',
        label: 'Filters [-4, 0, 1, 2, 5, 8] to [2, 8]',
        check: 'JSON.stringify(getPositiveEven([-4, 0, 1, 2, 5, 8])) === "[2,8]"',
      },
      {
        id: 'none',
        label: 'Returns [] when no items match',
        check: 'JSON.stringify(getPositiveEven([-3, -2, 0, 1, 3])) === "[]"',
      },
      {
        id: 'all',
        label: 'Handles [4, 6, 12] -> [4, 6, 12]',
        check: 'JSON.stringify(getPositiveEven([4, 6, 12])) === "[4,6,12]"',
      },
    ],
    quickCheck: {
      question: 'What is the index of "CSS" in const skills = ["HTML", "CSS", "JS"];?',
      options: ['1', '0', '2', '3'],
      correctIndex: 0,
      explanation: 'JavaScript arrays are zero-indexed: "HTML" is at 0, "CSS" is at 1, and "JS" is at 2.',
    },
  },
  {
    id: 'algo-find-max',
    trackId: 'algorithms',
    order: 2,
    title: 'Finding the Maximum Value',
    durationMinutes: 12,
    difficulty: 'Challenge',
    xp: 100,
    mode: 'js',
    summary: 'Scan an array in a single pass to track and return its largest number, including negative lists.',
    concepts: [
      {
        heading: 'Initialize Smartly',
        body: 'Start by assuming the first element (numbers[0]) is the largest so far—never assume 0, because all values in the array might be negative.',
        example: `let best = numbers[0];\nfor (let i = 1; i < numbers.length; i++) {\n  if (numbers[i] > best) {\n    best = numbers[i];\n  }\n}`,
      },
    ],
    instructions: [
      'Write findMax(numbers) to return the largest number in the array.',
      'Return null if the array is empty.',
      'Make sure it works when every number is negative (e.g. [-9, -3, -12] -> -3).',
    ],
    starterCode: `function findMax(numbers) {\n  if (numbers.length === 0) return null;\n  let max = numbers[0];\n  // Scan remaining elements\n  \n  return max;\n}\n\nconsole.log(findMax([3, 19, 7, 4]));\nconsole.log(findMax([-9, -3, -12]));\n`,
    solutionCode: `function findMax(numbers) {\n  if (numbers.length === 0) return null;\n  let max = numbers[0];\n  for (let i = 1; i < numbers.length; i++) {\n    if (numbers[i] > max) {\n      max = numbers[i];\n    }\n  }\n  return max;\n}\n\nconsole.log(findMax([3, 19, 7, 4]));\nconsole.log(findMax([-9, -3, -12]));\n`,
    hints: [
      'Loop from i = 1 to numbers.length - 1.',
      'Inside the loop: if (numbers[i] > max) { max = numbers[i]; }',
    ],
    tests: [
      { id: 'max-pos', label: 'findMax([3, 19, 7, 4]) returns 19', check: 'findMax([3, 19, 7, 4]) === 19' },
      { id: 'max-neg', label: 'findMax([-9, -3, -12]) returns -3', check: 'findMax([-9, -3, -12]) === -3' },
      { id: 'max-single', label: 'findMax([42]) returns 42', check: 'findMax([42]) === 42' },
      { id: 'max-empty', label: 'findMax([]) returns null', check: 'findMax([]) === null' },
    ],
    quickCheck: {
      question: 'Why is initializing max = 0 a bug when finding the maximum of an array?',
      options: [
        'It returns the wrong answer if every number in the array is negative',
        'JavaScript does not allow comparing numbers to 0',
        'Loops cannot start after initializing a number',
        'It makes the array shorter',
      ],
      correctIndex: 0,
      explanation: 'For [-10, -5, -2], starting max at 0 would wrongly return 0 even though 0 is not in the array.',
    },
  },
  {
    id: 'algo-fizzbuzz',
    trackId: 'algorithms',
    order: 3,
    title: 'Classic FizzBuzz Challenge',
    durationMinutes: 14,
    difficulty: 'Challenge',
    xp: 120,
    mode: 'js',
    summary: 'Combine loops, remainder arithmetic (%), and careful condition ordering to solve coding\'s most famous warmup.',
    concepts: [
      {
        heading: 'Order of Conditions Matters',
        body: 'Because numbers divisible by both 3 and 5 (like 15) match the individual checks too, always test n % 15 === 0 first.',
        example: `if (i % 3 === 0 && i % 5 === 0) {\n  // FizzBuzz\n}`,
      },
    ],
    instructions: [
      'Complete fizzBuzz(n) to return an array of length n for numbers 1 through n:',
      'Push "FizzBuzz" if divisible by both 3 and 5.',
      'Push "Fizz" if divisible by 3 only.',
      'Push "Buzz" if divisible by 5 only.',
      'Otherwise push the number itself.',
    ],
    starterCode: `function fizzBuzz(n) {\n  const result = [];\n  for (let i = 1; i <= n; i++) {\n    // Check divisibility and push into result\n    \n  }\n  return result;\n}\n\nconsole.log(fizzBuzz(15));\n`,
    solutionCode: `function fizzBuzz(n) {\n  const result = [];\n  for (let i = 1; i <= n; i++) {\n    if (i % 3 === 0 && i % 5 === 0) {\n      result.push("FizzBuzz");\n    } else if (i % 3 === 0) {\n      result.push("Fizz");\n    } else if (i % 5 === 0) {\n      result.push("Buzz");\n    } else {\n      result.push(i);\n    }\n  }\n  return result;\n}\n\nconsole.log(fizzBuzz(15));\n`,
    hints: [
      'Check if (i % 3 === 0 && i % 5 === 0) before checking 3 or 5 alone.',
      'Use result.push(...) to append each value to the array.',
    ],
    tests: [
      {
        id: 'fb-5',
        label: 'fizzBuzz(5) returns [1, 2, "Fizz", 4, "Buzz"]',
        check: 'JSON.stringify(fizzBuzz(5)) === JSON.stringify([1, 2, "Fizz", 4, "Buzz"])',
      },
      {
        id: 'fb-15',
        label: '15th item in fizzBuzz(15) is "FizzBuzz"',
        check: 'fizzBuzz(15)[14] === "FizzBuzz" && fizzBuzz(15).length === 15',
      },
      {
        id: 'fb-9',
        label: '9th item is "Fizz" and 10th item is "Buzz"',
        check: 'fizzBuzz(10)[8] === "Fizz" && fizzBuzz(10)[9] === "Buzz"',
      },
    ],
    quickCheck: {
      question: 'What does 17 % 5 evaluate to in JavaScript?',
      options: ['2', '3', '3.4', '5'],
      correctIndex: 0,
      explanation: 'The remainder operator (%) returns what is left over after whole division: 5 fits into 17 three times (15), leaving a remainder of 2.',
    },
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // JavaScript Quiz (6 questions)
  {
    id: 'q-js-1',
    trackId: 'javascript',
    question: 'What will this snippet print to the console?',
    code: 'let count = 4;\ncount = count + 3;\nconsole.log(count);',
    options: ['7', '4', '43', 'undefined'],
    correctIndex: 0,
    explanation: 'count starts at 4, then gets reassigned to 4 + 3 = 7 before logging.',
  },
  {
    id: 'q-js-2',
    trackId: 'javascript',
    question: 'Which keyword prevents reassigning a variable after it is declared?',
    options: ['const', 'let', 'var', 'static'],
    correctIndex: 0,
    explanation: 'const locks the binding so it cannot be reassigned later, helping catch accidental edits.',
  },
  {
    id: 'q-js-3',
    trackId: 'javascript',
    question: 'What is the data type of "42" (in quotes)?',
    options: ['string', 'number', 'boolean', 'array'],
    correctIndex: 0,
    explanation: 'Anything enclosed in quotes is treated as a string of text characters, even if those characters are digits.',
  },
  {
    id: 'q-js-4',
    trackId: 'javascript',
    question: 'What does this function return when called as double(6)?',
    code: 'function double(n) {\n  return n * 2;\n}',
    options: ['12', '6', '62', 'undefined'],
    correctIndex: 0,
    explanation: 'The parameter n receives 6, and n * 2 returns 12.',
  },
  {
    id: 'q-js-5',
    trackId: 'javascript',
    question: 'Which expression checks whether a number is NOT equal to 0 strictly?',
    options: ['num !== 0', 'num !=> 0', 'num =! 0', 'not(num == 0)'],
    correctIndex: 0,
    explanation: '!== is the strict inequality operator in JavaScript.',
  },
  {
    id: 'q-js-6',
    trackId: 'javascript',
    question: 'What happens if you forget a return statement inside a calculation function?',
    options: [
      'The function returns undefined',
      'It returns the last variable declared',
      'It automatically returns 0',
      'It crashes the browser window',
    ],
    correctIndex: 0,
    explanation: 'Functions without an explicit return always evaluate to undefined when called.',
  },

  // Web HTML & CSS Quiz (6 questions)
  {
    id: 'q-web-1',
    trackId: 'web',
    question: 'Which HTML element wraps the main visible content of a webpage?',
    options: ['<body>', '<meta>', '<head>', '<style>'],
    correctIndex: 0,
    explanation: '<body> holds all visible headings, paragraphs, buttons, images, and layout elements.',
  },
  {
    id: 'q-web-2',
    trackId: 'web',
    question: 'Which tag creates a clickable hyperlink?',
    options: ['<a href="...">', '<link src="...">', '<href url="...">', '<nav go="...">'],
    correctIndex: 0,
    explanation: 'The anchor tag <a> combined with the href attribute creates interactive links.',
  },
  {
    id: 'q-web-3',
    trackId: 'web',
    question: 'In CSS, which property controls space INSIDE an element’s border?',
    options: ['padding', 'margin', 'outline-offset', 'float'],
    correctIndex: 0,
    explanation: 'Padding creates breathing room between the content and the element border.',
  },
  {
    id: 'q-web-4',
    trackId: 'web',
    question: 'Which CSS declaration enables Flexbox on a parent container?',
    options: ['display: flex;', 'layout: flex;', 'position: flex;', 'align: row;'],
    correctIndex: 0,
    explanation: 'Setting display: flex on the parent lets its direct children align along a row or column.',
  },
  {
    id: 'q-web-5',
    trackId: 'web',
    question: 'What does border-radius: 12px do?',
    options: [
      'Rounds the corners of an element',
      'Makes the border 12 pixels thick',
      'Adds a 12px drop shadow',
      'Centers text horizontally',
    ],
    correctIndex: 0,
    explanation: 'border-radius curves each corner of the element’s outer box.',
  },
  {
    id: 'q-web-6',
    trackId: 'web',
    question: 'Which selector targets elements with class="card"?',
    options: ['.card', '#card', 'card', '*card'],
    correctIndex: 0,
    explanation: 'In CSS, a leading dot (.) selects by class name, whereas # selects by unique ID.',
  },

  // Algorithms Quiz (6 questions)
  {
    id: 'q-algo-1',
    trackId: 'algorithms',
    question: 'What does [10, 20, 30][2] evaluate to?',
    options: ['30', '20', '10', 'undefined'],
    correctIndex: 0,
    explanation: 'Array indexing starts at 0: index 0 is 10, index 1 is 20, index 2 is 30.',
  },
  {
    id: 'q-algo-2',
    trackId: 'algorithms',
    question: 'What does items.push("x") do to an array?',
    options: [
      'Adds "x" to the end of the array',
      'Removes the last item',
      'Replaces the first item',
      'Sorts the array alphabetically',
    ],
    correctIndex: 0,
    explanation: 'push() appends one or more new elements to the end of an array.',
  },
  {
    id: 'q-algo-3',
    trackId: 'algorithms',
    question: 'In FizzBuzz, why must you check divisibility by both 3 and 5 FIRST?',
    options: [
      'Otherwise 15 would match the 3 or 5 branch early and skip "FizzBuzz"',
      'JavaScript cannot evaluate && after else if',
      'Checking 15 last causes an infinite loop',
      'Order does not actually matter',
    ],
    correctIndex: 0,
    explanation: 'if / else if stops at the first matching branch, so the combined condition must come before the individual ones.',
  },
  {
    id: 'q-algo-4',
    trackId: 'algorithms',
    question: 'What does the filter() method return?',
    options: [
      'A new array containing only items that pass the test function',
      'Only the first matching item',
      'A single boolean true or false',
      'The sum of all numbers in the array',
    ],
    correctIndex: 0,
    explanation: 'filter() keeps the original array unchanged and returns a brand new array of matching elements.',
  },
  {
    id: 'q-algo-5',
    trackId: 'algorithms',
    question: 'What is the remainder of 21 % 4?',
    options: ['1', '5', '4', '0'],
    correctIndex: 0,
    explanation: '4 goes into 21 five times (20), leaving a remainder of 1.',
  },
  {
    id: 'q-algo-6',
    trackId: 'algorithms',
    question: 'When finding the smallest number in a non-empty array, what should min start as?',
    options: ['numbers[0]', '0', '1', '-1'],
    correctIndex: 0,
    explanation: 'Starting with the first element guarantees your answer comes from the actual array data, even for all-positive or all-negative lists.',
  },
];

export const PLAYGROUND_TEMPLATES = {
  js: {
    label: 'JavaScript Console',
    code: `// Welcome to the CodeDesk Playground\n// Edit freely and click Run (or press Ctrl+Enter)\n\nfunction greetTeam(names) {\n  for (const name of names) {\n    console.log("Hello, " + name + "! Ready to code?");\n  }\n}\n\nconst learners = ["Maya", "Jordan", "Priya"];\ngreetTeam(learners);\n\nconst scores = [82, 95, 88, 91];\nconst average = scores.reduce((sum, n) => sum + n, 0) / scores.length;\nconsole.log("Average score:", average);\n`,
  },
  html: {
    label: 'HTML & CSS Preview',
    code: `<style>\n  .panel {\n    max-width: 440px;\n    margin: 24px auto;\n    padding: 24px;\n    background: #f8fafc;\n    border: 1px solid #dbe2ea;\n    border-radius: 12px;\n    font-family: "Segoe UI", system-ui, sans-serif;\n  }\n  .title {\n    margin: 0 0 8px;\n    font-size: 20px;\n    color: #0f172a;\n  }\n  .desc {\n    margin: 0 0 16px;\n    font-size: 14px;\n    color: #475569;\n  }\n  .btn {\n    background: #0067c0;\n    color: #ffffff;\n    border: none;\n    border-radius: 6px;\n    padding: 9px 18px;\n    font-weight: 600;\n    cursor: pointer;\n  }\n</style>\n\n<div class="panel">\n  <h2 class="title">Interactive Card Preview</h2>\n  <p class="desc">Modify the HTML, CSS, or add a small script to experiment live.</p>\n  <button class="btn" onclick="this.textContent = 'Clicked!'">Try Clicking Me</button>\n</div>\n`,
  },
};

export function getTrackById(id: TrackId): Track {
  return TRACKS.find((t) => t.id === id) || TRACKS[0];
}

export function getLessonsByTrack(trackId: TrackId): Lesson[] {
  return LESSONS.filter((l) => l.trackId === trackId).sort((a, b) => a.order - b.order);
}

export function getLessonById(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

export function getQuestionsByTrack(trackId: TrackId | 'mixed'): QuizQuestion[] {
  if (trackId === 'mixed') return QUIZ_QUESTIONS;
  return QUIZ_QUESTIONS.filter((q) => q.trackId === trackId);
}
