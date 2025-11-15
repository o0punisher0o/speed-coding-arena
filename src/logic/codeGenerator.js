// Code snippet generator for different programming languages
export class CodeGenerator {
    constructor() {
        this.snippets = {
            python: [
                // Easy snippets (short)
                'x = 5',
                'print("Hi")',
                'a = [1, 2]',
                'def add():\n    return 1',
                'x = True',
                'y = None',
                'z = 3.14',
                'name = "Bob"',
                
                // Medium snippets
                'def hello():\n    print("Hello")',
                'for i in range(10):\n    print(i)',
                'x = [1, 2, 3]\ny = sum(x)',
                'if x > 0:\n    return True\nelse:\n    return False',
                'data = {"key": "value"}\nprint(data["key"])',
                'nums = [x*2 for x in range(5)]',
                'def square(n):\n    return n * n',
                'with open("file.txt") as f:\n    data = f.read()',
                'result = 10 if x > 5 else 0',
                'my_list = list(range(1, 6))',
                'import math\nprint(math.pi)',
                'def greet(name):\n    return f"Hello {name}"',
                
                // Hard snippets (longer)
                'class User:\n    def __init__(self, name):\n        self.name = name',
                'try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print("Error")',
                'def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n-1)',
                'def fibonacci(n):\n    if n <= 1:\n        return n\n    return fibonacci(n-1) + fibonacci(n-2)',
                'class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        pass',
                'def quicksort(arr):\n    if len(arr) <= 1:\n        return arr\n    pivot = arr[0]\n    return quicksort([x for x in arr[1:] if x < pivot]) + [pivot]',
                'def binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if arr[mid] == target:\n            return mid',
                'def merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    return merge(left, right)'
            ],
            javascript: [
                // Easy snippets (short)
                'let x = 5;',
                'const y = 10;',
                'var name = "Alice";',
                'let arr = [1, 2];',
                'const sum = 0;',
                'let flag = true;',
                'const pi = 3.14;',
                'let obj = {};',
                
                // Medium snippets
                'const sum = (a, b) => a + b;',
                'for (let i = 0; i < 10; i++) {\n    console.log(i);\n}',
                'const arr = [1, 2, 3];\nconst doubled = arr.map(x => x * 2);',
                'if (x > 0) {\n    return true;\n} else {\n    return false;\n}',
                'const obj = {key: "value"};\nconsole.log(obj.key);',
                'const nums = [1, 2, 3, 4, 5];\nconst sum = nums.reduce((a, b) => a + b);',
                'function square(n) {\n    return n * n;\n}',
                'const greet = name => `Hello ${name}`;',
                'const filtered = arr.filter(x => x > 5);',
                'const found = arr.find(x => x === 3);',
                'const hasValue = arr.includes(5);',
                'const reversed = arr.reverse();',
                
                // Hard snippets (longer)
                'class User {\n    constructor(name) {\n        this.name = name;\n    }\n}',
                'async function fetchData() {\n    const res = await fetch(url);\n    return res.json();\n}',
                'function fibonacci(n) {\n    if (n <= 1) return n;\n    return fibonacci(n-1) + fibonacci(n-2);\n}',
                'function factorial(n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}',
                'class Animal {\n    constructor(name) {\n        this.name = name;\n    }\n    speak() {\n        console.log(`${this.name} makes a sound`);\n    }\n}',
                'const quicksort = arr => {\n    if (arr.length <= 1) return arr;\n    const pivot = arr[0];\n    const left = arr.slice(1).filter(x => x < pivot);\n    const right = arr.slice(1).filter(x => x >= pivot);\n    return [...quicksort(left), pivot, ...quicksort(right)];\n};',
                'function binarySearch(arr, target) {\n    let left = 0, right = arr.length - 1;\n    while (left <= right) {\n        const mid = Math.floor((left + right) / 2);\n        if (arr[mid] === target) return mid;\n        if (arr[mid] < target) left = mid + 1;\n        else right = mid - 1;\n    }\n    return -1;\n}',
                'const debounce = (func, delay) => {\n    let timeoutId;\n    return (...args) => {\n        clearTimeout(timeoutId);\n        timeoutId = setTimeout(() => func(...args), delay);\n    };\n};'
            ],
            pseudocode: [
                // Easy snippets (short)
                'SET x TO 5',
                'PRINT "Hello"',
                'SET y TO 10',
                'IF x > 0 THEN\n    PRINT x\nEND IF',
                'SET flag TO true',
                'SET name TO "Alice"',
                'SET arr TO [1, 2]',
                'PRINT x + y',
                
                // Medium snippets
                'SET x TO 10\nIF x > 5 THEN\n    PRINT "Large"\nEND IF',
                'FOR i FROM 1 TO 10\n    PRINT i\nEND FOR',
                'FUNCTION add(a, b)\n    RETURN a + b\nEND FUNCTION',
                'WHILE x < 100\n    SET x TO x * 2\nEND WHILE',
                'ARRAY numbers = [1, 2, 3, 4, 5]\nSET sum TO 0\nFOR EACH num IN numbers\n    SET sum TO sum + num\nEND FOR',
                'FUNCTION square(n)\n    RETURN n * n\nEND FUNCTION',
                'SET result TO 0\nFOR i FROM 1 TO 5\n    SET result TO result + i\nEND FOR',
                'IF x > 10 THEN\n    PRINT "Big"\nELSE\n    PRINT "Small"\nEND IF',
                'ARRAY arr = [5, 2, 8, 1]\nFOR EACH item IN arr\n    PRINT item\nEND FOR',
                'SET counter TO 0\nWHILE counter < 5\n    PRINT counter\n    SET counter TO counter + 1\nEND WHILE',
                
                // Hard snippets (longer)
                'IF condition THEN\n    DO action1\nELSE IF other_condition THEN\n    DO action2\nELSE\n    DO action3\nEND IF',
                'FUNCTION factorial(n)\n    IF n <= 1 THEN\n        RETURN 1\n    END IF\n    RETURN n * factorial(n - 1)\nEND FUNCTION',
                'FUNCTION fibonacci(n)\n    IF n <= 1 THEN\n        RETURN n\n    END IF\n    RETURN fibonacci(n-1) + fibonacci(n-2)\nEND FUNCTION',
                'FUNCTION binary_search(arr, target)\n    SET left TO 0\n    SET right TO LENGTH(arr) - 1\n    WHILE left <= right\n        SET mid TO (left + right) / 2\n        IF arr[mid] = target THEN\n            RETURN mid\n        END IF\n    END WHILE\nEND FUNCTION',
                'FUNCTION bubble_sort(arr)\n    FOR i FROM 0 TO LENGTH(arr) - 1\n        FOR j FROM 0 TO LENGTH(arr) - i - 1\n            IF arr[j] > arr[j+1] THEN\n                SWAP arr[j] AND arr[j+1]\n            END IF\n        END FOR\n    END FOR\nEND FUNCTION',
                'FUNCTION find_max(arr)\n    SET max TO arr[0]\n    FOR EACH item IN arr\n        IF item > max THEN\n            SET max TO item\n        END IF\n    END FOR\n    RETURN max\nEND FUNCTION'
            ]
        };
    }

    /**
     * Generate a random code snippet
     * @returns {Object} - Contains code text and language
     */
    generateSnippet() {
        const languages = Object.keys(this.snippets);
        const randomLang = languages[Math.floor(Math.random() * languages.length)];
        const snippetsForLang = this.snippets[randomLang];
        const randomSnippet = snippetsForLang[Math.floor(Math.random() * snippetsForLang.length)];
        
        return {
            code: randomSnippet,
            language: randomLang
        };
    }

    /**
     * Get snippet by difficulty (based on length)
     * @param {string} difficulty - 'easy', 'medium', 'hard'
     * @returns {Object} - Contains code text and language
     */
    generateByDifficulty(difficulty = 'medium') {
        const allSnippets = [];
        
        // Collect all snippets with their language
        for (const [lang, snippets] of Object.entries(this.snippets)) {
            snippets.forEach(code => {
                allSnippets.push({ code, language: lang, length: code.length });
            });
        }
        
        // Sort by length
        allSnippets.sort((a, b) => a.length - b.length);
        
        // Select based on difficulty
        let selectedSnippet;
        if (difficulty === 'easy') {
            // First third
            const easySnippets = allSnippets.slice(0, Math.floor(allSnippets.length / 3));
            selectedSnippet = easySnippets[Math.floor(Math.random() * easySnippets.length)];
        } else if (difficulty === 'hard') {
            // Last third
            const hardSnippets = allSnippets.slice(Math.floor(allSnippets.length * 2 / 3));
            selectedSnippet = hardSnippets[Math.floor(Math.random() * hardSnippets.length)];
        } else {
            // Middle third
            const start = Math.floor(allSnippets.length / 3);
            const end = Math.floor(allSnippets.length * 2 / 3);
            const mediumSnippets = allSnippets.slice(start, end);
            selectedSnippet = mediumSnippets[Math.floor(Math.random() * mediumSnippets.length)];
        }
        
        return {
            code: selectedSnippet.code,
            language: selectedSnippet.language
        };
    }
}
