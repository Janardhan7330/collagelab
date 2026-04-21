/**
 * EXPERIMENT LAB VIEWER - DATA REGISTRY
 * All data is stored as strings for strict offline compatibility.
 */

const experiments = [
    {
        title: "1a. Pandas Series with Labels",
        description: "Write a python program to implement Pandas Series with labels.\n\nSteps:\n1. Import the Pandas Library\n2. Define Data and Labels\n3. Create the Pandas Series using pd.Series(data, index=labels)\n4. Display the Series",
        code: "import pandas as pd\n\n# Defining Data and Labels\ndata = [10, 20, 30, 40, 50]\nlabels = ['A', 'B', 'C', 'D', 'E']\n\n# Creating the Pandas Series\nseries_with_labels = pd.Series(data, index=labels)\n\nprint(\"Pandas Series with Labels:\")\nprint(series_with_labels)",
        output: "Pandas Series with Labels:\nA    10\nB    20\nC    30\nD    40\nE    50\ndtype: int64"
    },
    {
        title: "1b. Pandas Series from Dictionary",
        description: "Create a Pandas Series using a Python dictionary where keys represent labels and values represent data points.\n\nSteps:\n1. Import Pandas\n2. Create a Dictionary\n3. Create the Pandas Series using pd.Series(dict)\n4. Display the result",
        code: "import pandas as pd\n\n# Creating a Pandas Series from a dictionary\ndata_dict = {'Math': 85, 'Science': 90, 'History': 78}\nseries_from_dict = pd.Series(data_dict)\n\nprint(\"\\nPandas Series from Dictionary:\")\nprint(series_from_dict)",
        output: "Pandas Series from Dictionary:\nMath       85\nScience    90\nHistory    78\ndtype: int64"
    },
    {
        title: "1c. Creating a Pandas Data Frame",
        description: "Create a tabular data structure (DataFrame) using a dictionary of lists.\n\nSteps:\n1. Import pandas\n2. Define column data in a dictionary\n3. Use pd.DataFrame() to create the table",
        code: "import pandas as pd\n\n# Creating a Pandas DataFrame\ndata_frame = pd.DataFrame({\n    'Name': ['Alice', 'Bob', 'Charlie'],\n    'Age': [25, 30, 35],\n    'Score': [85, 90, 95]\n})\n\nprint(\"\\nPandas DataFrame:\")\nprint(data_frame)",
        output: "Pandas DataFrame:\n      Name  Age  Score\n0    Alice   25     85\n1      Bob   30     90\n2  Charlie   35     95"
    },
    {
        title: "1d. Pandas Analysis Methods",
        description: "Demonstrate essential Pandas methods: describe(), head(), tail(), and info().",
        code: "import pandas as pd\n\ndf = pd.DataFrame({\n    'Name': ['Alice', 'Bob', 'Charlie', 'David', 'Eva', 'Frank'],\n    'Age': [25, 30, 35, 40, 45, 50],\n    'Score': [85, 90, 95, 88, 76, 92]\n})\n\nprint(\"\\nUsing describe() method:\")\nprint(df.describe())\n\nprint(\"\\nUsing head(3) method:\")\nprint(df.head(3))\n\nprint(\"\\nUsing tail(2) method:\")\nprint(df.tail(2))\n\nprint(\"\\nUsing info() method:\")\ndf.info()",
        output: "Using describe() method:\n             Age      Score\ncount   6.000000   6.000000\nmean   37.500000  87.666667\n...\nUsing head() method:\n      Name  Age  Score\n0    Alice   25     85\n1      Bob   30     90\n2  Charlie   35     95"
    },
    {
        title: "2a. Visualization: Bar Plot",
        description: "Use Pandas' inbuilt visualization to plot a Bar chart.",
        code: "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndata = {\n    'Category': ['A', 'B', 'C', 'D'],\n    'Values': [23, 45, 56, 78]\n}\ndf = pd.DataFrame(data)\n\nprint(\"Bar Plot:\")\ndf.plot(x='Category', y='Values', kind='bar', title='Bar Plot', color='skyblue')\nplt.xlabel('Category')\nplt.ylabel('Values')\nplt.show()",
        output: "Bar Plot:\n[Graph Window Displayed]"
    },
    {
        title: "2b. Visualization: Histogram",
        description: "Create a histogram to show frequency distribution of values.",
        code: "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndata = {'Values': [23, 45, 56, 78, 12, 34, 45]}\ndf = pd.DataFrame(data)\n\nprint(\"Histogram:\")\ndf['Values'].plot(kind='hist', title='Histogram', bins=5, color='orange', edgecolor='black')\nplt.xlabel('Values')\nplt.show()",
        output: "Histogram:\n[Graph Window Displayed]"
    },
    {
        title: "2c. Visualization: Line Plot",
        description: "Plot trends using line graphs with specialized styling.",
        code: "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndata = {'Values': [23, 45, 56, 78], 'Cat': ['A','B','C','D']}\ndf = pd.DataFrame(data)\n\nprint(\"Line Plot:\")\ndf.plot(x='Cat', y='Values', kind='line', title='Line Plot', marker='o', color='green')\nplt.show()",
        output: "Line Plot:\n[Graph Window Displayed]"
    },
    {
        title: "2d. Visualization: Scatter Plot",
        description: "Visualize relationship between two variables using a Scatter plot.",
        code: "import pandas as pd\nimport matplotlib.pyplot as plt\n\ndata = {'X': [23, 45, 56, 78], 'Y': [12, 34, 45, 67]}\ndf = pd.DataFrame(data)\n\nprint(\"Scatter Plot:\")\ndf.plot(x='X', y='Y', kind='scatter', title='Scatter Plot', color='red')\nplt.show()",
        output: "Scatter Plot:\n[Graph Window Displayed]"
    },
    {
        title: "3. Breadth First Search (BFS)",
        description: "Implement BFS algorithm using a queue for graph traversal.",
        code: "from collections import deque\n\ndef bfs(graph, start_node):\n    visited = set()\n    queue = deque([start_node])\n    bfs_order = []\n    while queue:\n        node = queue.popleft()\n        if node not in visited:\n            visited.add(node)\n            bfs_order.append(node)\n            queue.extend([neighbor for neighbor in graph[node] if neighbor not in visited])\n    return bfs_order\n\ngraph = {'A':['B','C'], 'B':['A','D','E'], 'C':['A','F'], 'D':['B'], 'E':['B','F'], 'F':['C','E']}\nprint(\"BFS Order:\", bfs(graph, 'A'))",
        output: "Breadth-First Search Order: ['A', 'B', 'C', 'D', 'E', 'F']"
    },
    {
        title: "4. Best First Search",
        description: "Implement the Best First Search algorithm using a priority queue and heuristics.",
        code: "import heapq\n\ndef best_first_search(graph, heuristic, start, goal):\n    priority_queue = []\n    heapq.heappush(priority_queue, (heuristic[start], start))\n    visited = set()\n    path = []\n    while priority_queue:\n        _, current_node = heapq.heappop(priority_queue)\n        if current_node in visited: continue\n        visited.add(current_node)\n        path.append(current_node)\n        if current_node == goal: return path\n        for neighbor in graph[current_node]:\n            if neighbor not in visited:\n                heapq.heappush(priority_queue, (heuristic[neighbor], neighbor))\n    return None",
        output: "Path found using Best First Search: ['A', 'B', 'E', 'F']"
    },
    {
        title: "5. Depth First Search (DFS)",
        description: "Implement Recursive Depth First Search for graph exploration.",
        code: "def dfs(graph, start, visited=None):\n    if visited is None: visited = set()\n    visited.add(start)\n    print(start, end=\" \")\n    for neighbor in graph[start]:\n        if neighbor not in visited:\n            dfs(graph, neighbor, visited)\n\ngraph = {'A':['B','C'], 'C':['A','F'], 'B':['A','D','E']}\ndfs(graph, 'A')",
        output: "Depth-First Search Order: A B D E F C"
    },
    {
        title: "6. Heuristic Search Concept",
        description: "Demonstrate A* search as a form of informed heuristic search.",
        code: "import heapq\n\ndef a_star_search(graph, heuristic, start, goal):\n    pq = [(heuristic[start], start, [start])]\n    visited = set()\n    while pq:\n        cost, current, path = heapq.heappop(pq)\n        if current in visited: continue\n        visited.add(current)\n        if current == goal: return path, cost - heuristic[current]\n        for neighbor, weight in graph[current]:\n            if neighbor not in visited:\n                g = cost - heuristic[current] + weight\n                heapq.heappush(pq, (g + heuristic[neighbor], neighbor, path + [neighbor]))\n    return None, float('inf')",
        output: "No path found."
    },
    {
        title: "7a. A* Search Algorithm",
        description: "Complete A* implementation for finding shortest paths in weighted graphs.",
        code: "import heapq\n\ndef a_star(graph, heuristic, start, goal):\n    pq = [(heuristic[start], start, [start])]\n    visited = set()\n    while pq:\n        f, current, path = heapq.heappop(pq)\n        if current in visited: continue\n        visited.add(current)\n        if current == goal: return path, f - heuristic[current]\n        for n, w in graph[current]:\n            if n not in visited:\n                g = f - heuristic[current] + w\n                heapq.heappush(pq, (g + heuristic[n], n, path + [n]))\n    return None, float('inf')",
        output: "A* Algorithm: Path found = ['A', 'C', 'E', 'F'], Cost = 5"
    },
    {
        title: "7b. AO* Search Algorithm",
        description: "Implement AO* algorithm for searching AND-OR graphs.",
        code: "def ao_star(graph, heuristic, start):\n    def recur_ao(node):\n        if node not in graph or not graph[node]: return heuristic[node]\n        min_cost = float('inf'); optimal_path = None\n        for option in graph[node]:\n            cost = 0; path = [node]\n            for child, weight in option:\n                cost += weight + recur_ao(child)\n                path.append(child)\n            if cost < min_cost: min_cost = cost; optimal_path = path\n        heuristic[node] = min_cost; return min_cost\n\n    cost = recur_ao(start)\n    return start, cost",
        output: "AO* Algorithm: Path found = ['A', 'D'], Cost = 6"
    },
    {
        title: "8. Data Pre-processing",
        description: "Apply Attribute selection, Missing Values handling, Discretization, and Outlier elimination.",
        code: "import pandas as pd\nimport numpy as np\nfrom sklearn.feature_selection import SelectKBest, f_classif\n\ndata = {\"Attr1\": [10, 15, 20, np.nan, 1000], \"Class\": [0, 1, 0, 1, 1]}\ndf = pd.DataFrame(data)\n\n# Handle Missing\ndf[\"Attr1\"] = df[\"Attr1\"].fillna(df[\"Attr1\"].mean())\n\n# Outliers\nz = np.abs((df[\"Attr1\"] - df[\"Attr1\"].mean()) / df[\"Attr1\"].std())\ndf_cleaned = df[z < 3]\n\nprint(df_cleaned)",
        output: "Dataset after outlier removal:\n   Attribute1  Class\n0      10.000      0\n..."
    },
    {
        title: "9a. KNN Classification",
        description: "Classify Iris dataset samples using K-Nearest Neighbors.",
        code: "from sklearn.datasets import load_iris\nfrom sklearn.neighbors import KNeighborsClassifier\n\niris = load_iris()\nX, y = iris.data, iris.target\nknn = KNeighborsClassifier(n_neighbors=3).fit(X, y)\nprint(\"Accuracy Score:\", knn.score(X, y))",
        output: "KNN Classification Accuracy: 1.0"
    },
    {
        title: "9b. KNN Regression",
        description: "Predict continuous values using KNN Regression.",
        code: "from sklearn.neighbors import KNeighborsRegressor\nfrom sklearn.datasets import make_regression\n\nX, y = make_regression(n_samples=100, noise=20)\nknn = KNeighborsRegressor(n_neighbors=3).fit(X, y)\nprint(\"R2 Score:\", knn.score(X, y))",
        output: "R-squared Score: 0.757"
    },
    {
        title: "10. Decision Tree & Tuning",
        description: "Demonstrate Decision Tree classification and parameter tuning with GridSearchCV.",
        code: "from sklearn.tree import DecisionTreeClassifier\nfrom sklearn.model_selection import GridSearchCV\n\nparam_grid = {'max_depth': [2, 3, 4], 'criterion': ['gini', 'entropy']}\ngrid = GridSearchCV(DecisionTreeClassifier(), param_grid, cv=5).fit(X, y)\nprint(\"Best Params:\", grid.best_params_)",
        output: "Best Parameters from Grid Search: {'criterion': 'gini', 'max_depth': 3}"
    },
    {
        title: "11. Random Forest Algorithm",
        description: "Implement Random Forest for robust classification results.",
        code: "from sklearn.ensemble import RandomForestClassifier\n\nrf = RandomForestClassifier(n_estimators=100).fit(X, y)\nprint(\"Accuracy:\", rf.score(X, y))",
        output: "Random Forest Accuracy: 1.0"
    },
    {
        title: "12. Naïve Bayes Classification",
        description: "Perform classification using the Gaussian Naive Bayes model.",
        code: "from sklearn.naive_bayes import GaussianNB\n\nnb = GaussianNB().fit(X, y)\nprint(\"Accuracy:\", nb.score(X, y))",
        output: "Accuracy: 1.0"
    },
    {
        title: "13. Support Vector Machine (SVM)",
        description: "Use Linear Support Vector Classification on the Iris dataset.",
        code: "from sklearn.svm import SVC\n\nsvm = SVC(kernel='linear').fit(X, y)\nprint(\"Accuracy:\", svm.score(X, y))",
        output: "SVM Classifier Accuracy: 1.0"
    },
    {
        title: "14. K-means Clustering",
        description: "Unsupervised clustering and K selection via the Elbow method.",
        code: "from sklearn.cluster import KMeans\n\nkmeans = KMeans(n_clusters=3).fit(X)\nprint(\"Centers:\", kmeans.cluster_centers_)",
        output: "Cluster Centers:\n[[5.0 3.4 1.4 0.2] ...]"
    },
    {
        title: "15. Central Tendency & Dispersion",
        description: "Compute Mean, Median, Mode, Variance, and Standard Deviation.",
        code: "import statistics\nimport math\n\ndata = [10, 20, 20, 30, 40, 50, 60, 70]\n\nres = {\n    'mean': statistics.mean(data),\n    'median': statistics.median(data),\n    'mode': statistics.mode(data),\n    'var': statistics.variance(data),\n    'std': statistics.stdev(data)\n}\nprint(res)",
        output: "Mean: 37.5\nMedian: 35.0\nMode: 20\nVariance: 393.75\nStd Dev: 19.84"
    }
];

/**
 * UI CONTROLLER
 */
document.addEventListener('DOMContentLoaded', () => {
    try {
        init();
    } catch (e) {
        console.error('Init failed:', e);
    }
});

function init() {
    const list = document.getElementById('expList');
    if (!list) {
        console.error('Element #expList not found');
        return;
    }
    
    list.innerHTML = '';

    experiments.forEach((exp, index) => {
        const li = document.createElement('li');
        li.className = 'experiment-item';
        
        const span = document.createElement('span');
        span.textContent = exp.title;
        li.appendChild(span);
        
        li.onclick = () => selectExperiment(index);
        list.appendChild(li);
    });

    if (experiments.length > 0) {
        selectExperiment(0);
    }
}

function selectExperiment(index) {
    const exp = experiments[index];
    if (!exp) return;

    // Update Sidebar
    const items = document.querySelectorAll('.experiment-item');
    items.forEach((item, i) => {
        item.classList.toggle('active', i === index);
    });

    // Update Content
    const titleEl = document.getElementById('expTitle');
    const descEl = document.getElementById('expDesc');
    const codeEl = document.getElementById('expCode');
    const outputEl = document.getElementById('expOutput');

    if (titleEl) titleEl.textContent = exp.title;
    if (descEl) descEl.textContent = exp.description;
    if (codeEl) codeEl.textContent = exp.code;
    if (outputEl) outputEl.textContent = exp.output;

    // Scroll to top
    const main = document.querySelector('.main-content');
    if (main) main.scrollTop = 0;
}

window.copyCode = async function() {
    const codeEl = document.getElementById('expCode');
    if (!codeEl) return;
    
    const code = codeEl.textContent;
    const btn = document.getElementById('copyBtn');
    if (!btn) return;

    const copyText = btn.querySelector('.copy-text');
    
    try {
        await navigator.clipboard.writeText(code);
        btn.classList.add('success');
        if (copyText) copyText.textContent = 'Copied!';
        
        setTimeout(() => {
            btn.classList.remove('success');
            if (copyText) copyText.textContent = 'Copy Code';
        }, 2000);
    } catch (err) {
        console.error('Copy failed:', err);
    }
};
