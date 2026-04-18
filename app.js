/**
 * Experiment Registry
 * All codes stored as static strings to support offline file:// protocol.
 */
const experiments = [
    {
        title: "Lab Experiment 1: Factorial",
        code: `function factorial(n) {
    if (n < 0) return "Undefined";
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

console.log(factorial(5)); // Output: 120`
    },
    {
        title: "Lab Experiment 2: Image Navigation & Gallery",
        code: `<!-- [2C] Profile Navigation -->
<!DOCTYPE html>
<html>
<head>
    <title>Clickable Profile Images</title>
    <style>
        body { text-align: center; font-family: Arial; }
        img { border: 3px solid black; margin: 15px; }
    </style>
</head>
<body>
    <h1>Profile Navigation</h1>
    <a href="myprofile.html">
        <img src="myimage.jpg" alt="My Image" width="200" height="200">
    </a>
    <p>Click on my image to visit my profile</p>
    <a href="friendprofile.html">
        <img src="friendimage.jpg" alt="Friend Image" width="200" height="200">
    </a>
    <p>Click on friend's image to visit profile</p>
</body>
</html>

<!-- [2D] Image Gallery -->
<!DOCTYPE html>
<html>
<head>
    <title>Image Gallery</title>
    <style>
        body { text-align: center; font-family: Arial; }
        .gallery img {
            width: 100px; height: 100px; margin: 10px;
            border: 2px solid black; transition: 0.3s;
        }
        .gallery img:hover { transform: scale(1.1); border-color: blue; }
    </style>
</head>
<body>
    <h1>Image Gallery</h1>
    <div class="gallery">
        <a href="image1_large.jpg"><img src="image1_thumb.jpg" alt="Image 1"></a>
        <a href="image2_large.jpg"><img src="image2_thumb.jpg" alt="Image 2"></a>
        <a href="image3_large.jpg"><img src="image3_thumb.jpg" alt="Image 3"></a>
        <a href="image4_large.jpg"><img src="image4_thumb.jpg" alt="Image 4"></a>
    </div>
</body>
</html>

<!-- [My Profile Page] -->
<!DOCTYPE html>
<html>
<head>
    <title>My Profile</title>
</head>
<body>
    <h1>My Profile</h1>
    <img src="myimage.jpg" width="200" height="200">
    <p>Name: Hari Krishnan</p>
    <p>Course: B.Tech AI</p>
    <p>Description: Fast learner and interested in AI</p>
    <br>
    <a href="index.html">Go Back</a>
</body>
</html>`
    },
    {
        title: "Lab Experiment 3: Is Prime",
        code: `function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

console.log(isPrime(17)); // true`
    },
    {
        title: "Lab Experiment 4: Bubble Sort",
        code: `function bubbleSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    return arr;
}

console.log(bubbleSort([64, 34, 25, 12, 22]));`
    },
    {
        title: "Lab Experiment 5: Binary Search",
        code: `function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`
    },
    {
        title: "Lab Experiment 6: Palindrome",
        code: `function isPalindrome(str) {
    const clean = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return clean === clean.split('').reverse().join('');
}`
    },
    {
        title: "Lab Experiment 7: Reverse Array",
        code: `function reverseArray(arr) {
    let start = 0, end = arr.length - 1;
    while (start < end) {
        [arr[start], arr[end]] = [arr[end], arr[start]];
        start++;
        end--;
    }
    return arr;
}`
    },
    {
        title: "Lab Experiment 8: Matrix Addition",
        code: `function addMatrices(A, B) {
    return A.map((row, i) => 
        row.map((val, j) => val + B[i][j])
    );
}`
    },
    {
        title: "Lab Experiment 9: Find Max",
        code: `function findMax(arr) {
    return Math.max(...arr);
}`
    },
    {
        title: "Lab Experiment 10: GCD (Euclidean)",
        code: `function gcd(a, b) {
    while (b) {
        a %= b;
        [a, b] = [b, a];
    }
    return a;
}`
    },
    {
        title: "Lab Experiment 11: Linear Search",
        code: `function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i;
    }
    return -1;
}`
    },
    {
        title: "Lab Experiment 12: Selection Sort",
        code: `function selectionSort(arr) {
    for (let i = 0; i < arr.length; i++) {
        let min = i;
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] < arr[min]) min = j;
        }
        if (min !== i) [arr[i], arr[min]] = [arr[min], arr[i]];
    }
    return arr;
}`
    },
    {
        title: "Lab Experiment 13: Unique Elements",
        code: `function getUnique(arr) {
    return [...new Set(arr)];
}`
    },
    {
        title: "Lab Experiment 14: Leap Year",
        code: `function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}`
    },
    {
        title: "Lab Experiment 15: Merge Sort",
        code: `function merge(left, right) {
    let result = [], i = 0, j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) result.push(left[i++]);
        else result.push(right[j++]);
    }
    return result.concat(left.slice(i)).concat(right.slice(j));
}`
    },
    {
        title: "Lab Experiment 16: Stack Implementation",
        code: `class Stack {
    constructor() { this.items = []; }
    push(item) { this.items.push(item); }
    pop() { return this.items.pop(); }
    peek() { return this.items[this.items.length - 1]; }
}`
    },
    {
        title: "Lab Experiment 17: Queue Implementation",
        code: `class Queue {
    constructor() { this.items = []; }
    enqueue(item) { this.items.push(item); }
    dequeue() { return this.items.shift(); }
    peek() { return this.items[0]; }
}`
    },
    {
        title: "Lab Experiment 18: All-in-One Math Page",
        code: `<!DOCTYPE html>
<html>
<head>
    <title>Math Functions</title>
</head>
<body>

<h2>Enter Number:</h2>
<input type="number" id="num">
<button onclick="run()">Check</button>

<p id="output"></p>

<script>
// All functions in SAME file (no export/import)

function factorial(n) {
    if (n < 0) return "Undefined";
    let fact = 1;
    for (let i = 1; i <= n; i++) fact *= i;
    return fact;
}

function fibonacci(n) {
    let a = 0, b = 1, res = [0, 1];
    for (let i = 2; i < n; i++) {
        let c = a + b;
        res.push(c);
        a = b; b = c;
    }
    return res;
}

function primes(n) {
    let res = [];
    for (let i = 2; i <= n; i++) {
        let isPrime = true;
        for (let j = 2; j <= Math.sqrt(i); j++) {
            if (i % j === 0) {
                isPrime = false;
                break;
            }
        }
        if (isPrime) res.push(i);
    }
    return res;
}

function isPalindrome(n) {
    let str = n.toString();
    return str === str.split('').reverse().join('');
}

function run() {
    let n = parseInt(document.getElementById("num").value);

    let result = \`
    Factorial: \${factorial(n)} <br>
    Fibonacci: \${fibonacci(n)} <br>
    Primes: \${primes(n)} <br>
    Palindrome: \${isPalindrome(n)}
    \`;

    document.getElementById("output").innerHTML = result;
}
</script>

</body>
</html>`
    },
    {
        title: "Lab Experiment 19: Anagram Check",
        code: `function areAnagrams(s1, s2) {
    const sanitize = (s) => s.toLowerCase().split('').sort().join('');
    return sanitize(s1) === sanitize(s2);
}`
    },
    {
        title: "Lab Experiment 20: Character Frequency",
        code: `function getFreq(str) {
    const freq = {};
    for (let char of str) freq[char] = (freq[char] || 0) + 1;
    return freq;
}`
    }
];

/**
 * UI Controller
 */
document.addEventListener('DOMContentLoaded', () => {
    init();
});

function init() {
    const list = document.getElementById('expList');
    list.innerHTML = '';

    experiments.forEach((exp, index) => {
        const li = document.createElement('li');
        li.className = 'experiment-item';
        li.innerText = exp.title;
        li.onclick = () => selectExperiment(index);
        list.appendChild(li);
    });

    // Default selection
    if (experiments.length > 0) selectExperiment(0);
}

function selectExperiment(index) {
    const exp = experiments[index];
    
    // Update active UI
    document.querySelectorAll('.experiment-item').forEach((el, i) => {
        el.classList.toggle('active', i === index);
    });

    // Update main panel
    document.getElementById('selectedTitle').innerText = exp.title;
    document.getElementById('codeDisplay').innerText = exp.code;
    
    // Reset scroll to top
    document.querySelector('.code-container').scrollTop = 0;
}

window.copyCode = async function() {
    const code = document.getElementById('codeDisplay').innerText;
    try {
        await navigator.clipboard.writeText(code);
        const btn = document.querySelector('.btn-copy');
        const oldText = btn.innerText;
        btn.innerText = 'Copied!';
        btn.style.backgroundColor = '#10b981';
        setTimeout(() => {
            btn.innerText = oldText;
            btn.style.backgroundColor = '';
        }, 2000);
    } catch (err) {
        alert('Copy failed');
    }
};
