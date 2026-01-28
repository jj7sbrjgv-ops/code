// DOM Elements
const codeInput = document.getElementById('codeInput');
const analyzeBtn = document.getElementById('analyzeBtn');
const clearBtn = document.getElementById('clearBtn');
const sampleBtn = document.getElementById('sampleBtn');
const languageLabel = document.getElementById('languageLabel');
const placeholder = document.getElementById('placeholder');
const results = document.getElementById('results');

// HTML escape helper
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Sample code snippets
const samples = {
    javascript: `function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(10);
console.log(result);`,
    
    python: `def calculate_average(numbers):
    total = sum(numbers)
    count = len(numbers)
    return total / count if count > 0 else 0

data = [10, 20, 30, 40, 50]
avg = calculate_average(data)
print(f"Average: {avg}")`,
    
    java: `public class Calculator {
    public int add(int a, int b) {
        return a + b;
    }
    
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        System.out.println(calc.add(5, 3));
    }
}`,

    html: `<!DOCTYPE html>
<html>
<head>
    <title>Sample Page</title>
</head>
<body>
    <h1>Hello World</h1>
    <p>This is a sample paragraph.</p>
</body>
</html>`,

    cpp: `#include <iostream>
using namespace std;

int main() {
    int x = 10;
    int y = 20;
    int sum = x + y;
    cout << "Sum: " << sum << endl;
    return 0;
}`,

    csharp: `using System;

class Program {
    static void Main() {
        int[] numbers = {1, 2, 3, 4, 5};
        foreach (int num in numbers) {
            Console.WriteLine(num * 2);
        }
    }
}`,

    go: `package main

import "fmt"

func main() {
    numbers := []int{1, 2, 3, 4, 5}
    for _, num := range numbers {
        fmt.Println(num * 2)
    }
}`,

    rust: `fn main() {
    let numbers = vec![1, 2, 3, 4, 5];
    for num in numbers {
        println!("Number: {}", num * 2);
    }
}`,

    php: `<?php
function greet($name) {
    return "Hello, " . $name . "!";
}

$users = ["Alice", "Bob", "Charlie"];
foreach ($users as $user) {
    echo greet($user) . "\n";
}
?>`,

    ruby: `def calculate_sum(numbers)
  total = 0
  numbers.each do |num|
    total += num
  end
  return total
end

data = [10, 20, 30, 40, 50]
puts "Sum: #{calculate_sum(data)}"`,

    typescript: `interface User {
    name: string;
    age: number;
    email?: string;
}

function greetUser(user: User): string {
    return \`Hello, \${user.name}! You are \${user.age} years old.\`;
}

const user: User = { name: "Alice", age: 25 };
console.log(greetUser(user));`,

    kotlin: `data class Person(val name: String, val age: Int)

fun main() {
    val people = listOf(
        Person("Alice", 25),
        Person("Bob", 30),
        Person("Charlie", 35)
    )
    
    people.forEach { person ->
        println("\${person.name} is \${person.age} years old")
    }
}`
};

// Language detection
function detectLanguage(code) {
    const patterns = {
        typescript: /\b(interface|type\s+\w+\s*=|enum|namespace|as\s+\w+|: string|: number|: boolean|implements)\b/,
        kotlin: /\b(fun|val|var|data class|when|companion object|lateinit|private val|nullable)\b/,
        rust: /\b(fn|let mut|impl|struct|enum|match|println!|use std|Result|Option|unwrap)\b/,
        ruby: /\b(def\s+\w+|puts|attr_accessor|require|do \||end\b|\#\{)\b/,
        go: /\b(package|import|func|defer|goroutine|go func|fmt\.Println|:=)\b/,
        php: /\b(<\?php|\$\w+|echo|foreach|\->|namespace)\b/,
        cpp: /\b(#include|using namespace std|void|int main|cout|cin|vector)\b/,
        csharp: /\b(using System|namespace|Console\.|static void Main|WriteLine)\b/,
        javascript: /\b(function|const\s|var\s|=>|console\.|document\.|\.addEventListener)\b/,
        python: /\b(def|import|class|if __name__|print|range|self)\b/,
        java: /\b(public|class|static|void|new|extends|implements)\b/,
        html: /<!DOCTYPE|<html|<head|<body|<div|<span/i,
        css: /\{[\s\S]*?:\s*[\s\S]*?;\s*\}/,
        sql: /\b(SELECT|FROM|WHERE|INSERT|UPDATE|DELETE|JOIN)\b/i
    };

    let maxMatches = 0;
    let detectedLang = 'Unknown';

    for (const [lang, pattern] of Object.entries(patterns)) {
        const matches = (code.match(pattern) || []).length;
        if (matches > maxMatches) {
            maxMatches = matches;
            detectedLang = lang;
        }
    }

    return detectedLang;
}

// Analyze code
function analyzeCode(code) {
    const language = detectLanguage(code);
    const lines = code.split('\n');
    const nonEmptyLines = lines.filter(l => l.trim().length > 0);

    // Analyze structure
    const functions = (code.match(/function\s+\w+|def\s+\w+|public\s+\w+\s+\w+|<\w+/g) || []).length;
    const comments = (code.match(/\/\/|#|\/\*|\*\//g) || []).length / 2;
    const complexity = Math.min(5, Math.ceil(nonEmptyLines.length / 5));

    // Language icons
    const langIcons = {
        javascript: '🟨',
        typescript: '🔷',
        python: '🐍',
        java: '☕',
        kotlin: '🟣',
        cpp: '⚙️',
        csharp: '#️⃣',
        go: '🐹',
        rust: '🦀',
        php: '🐘',
        ruby: '💎',
        html: '🌐',
        css: '🎨',
        sql: '🗄️',
        unknown: '❓'
    };

    return {
        language,
        lines: lines.length,
        nonEmptyLines: nonEmptyLines.length,
        functions,
        comments,
        complexity,
        icon: langIcons[language.toLowerCase()] || langIcons.unknown
    };
}

// Analyze lines with detailed explanation
function analyzeLines(code) {
    const lines = code.split('\n');
    const analysis = [];

    lines.forEach((line, index) => {
        const lineNum = index + 1;
        const trimmed = line.trim();

        if (trimmed.length === 0) return;

        let type = '📝';
        let explanation = '';
        let detail = '';

        if (/^\/\/|^#|^\/\*|\*\//.test(trimmed)) {
            type = '💬';
            explanation = 'コメント';
            detail = 'コードの説明や注釈を記述しています';
        } else if (/\bfunction\s+(\w+)\s*\(/.test(trimmed)) {
            type = '🔧';
            explanation = '関数定義';
            const match = trimmed.match(/\bfunction\s+(\w+)\s*\(/);
            detail = `「${match ? match[1] : 'unknown'}」という名前の関数を定義しています`;
        } else if (/\b(const|let|var)\s+(\w+)\s*=\s*function/.test(trimmed)) {
            type = '🔧';
            explanation = '関数定義（変数代入）';
            const match = trimmed.match(/\b(const|let|var)\s+(\w+)/);
            detail = `${match ? match[1] : 'var'}を使用して関数を定義しています`;
        } else if (/\bdef\s+(\w+)/.test(trimmed)) {
            type = '🔧';
            explanation = '関数定義（Python）';
            const match = trimmed.match(/\bdef\s+(\w+)/);
            detail = `「${match ? match[1] : 'unknown'}」という関数をPythonで定義しています`;
        } else if (/\bclass\s+(\w+)/.test(trimmed)) {
            type = '🏛️';
            explanation = 'クラス定義';
            const match = trimmed.match(/\bclass\s+(\w+)/);
            detail = `「${match ? match[1] : 'unknown'}」というクラスを定義しています`;
        } else if (/\bif\s*\(/.test(trimmed) || /\bif\s+/.test(trimmed)) {
            type = '🔀';
            explanation = '条件分岐（if）';
            detail = '条件によって異なる処理を実行します';
        } else if (/\belse\s*if|else\s*{/.test(trimmed)) {
            type = '🔀';
            explanation = '条件分岐（else）';
            detail = '前の条件がfalseの場合の処理を指定します';
        } else if (/\bfor\s*\(/.test(trimmed) || /\bfor\s+/.test(trimmed)) {
            type = '🔁';
            explanation = 'ループ処理（for）';
            detail = '指定回数だけ処理を繰り返します';
        } else if (/\bwhile\s*\(/.test(trimmed)) {
            type = '🔁';
            explanation = 'ループ処理（while）';
            detail = '条件がtrueの間、処理を繰り返します';
        } else if (/\breturn\b/.test(trimmed)) {
            type = '↩️';
            explanation = 'リターン（戻り値）';
            const match = trimmed.match(/return\s+(.+?)(?:;)?$/);
            detail = match ? `「${match[1]}」を戻り値として返します` : '関数から抜けて呼び出し元に制御を戻します';
        } else if (/\bimport\b|\brequire\b/.test(trimmed)) {
            type = '📦';
            explanation = 'モジュール読み込み';
            detail = '外部のライブラリやモジュールを使用します';
        } else if (/<script|<link|<style/.test(trimmed)) {
            type = '📦';
            explanation = 'リソース読み込み';
            detail = 'HTMLファイルにリソースを読み込みます';
        } else if (/\.\w+\s*\(/.test(trimmed)) {
            type = '⚙️';
            explanation = 'メソッド呼び出し';
            const match = trimmed.match(/\.(\w+)\s*\(/);
            detail = `オブジェクトの「${match ? match[1] : 'unknown'}」メソッドを実行します`;
        } else if (/\bconst\s+\w+\s*=|let\s+\w+\s*=|var\s+\w+\s*=/.test(trimmed)) {
            type = '💾';
            explanation = '変数定義・割り当て';
            const match = trimmed.match(/\b(const|let|var)\s+(\w+)/);
            detail = match ? `「${match[2]}」という${match[1] === 'const' ? '定数' : '変数'}を定義します` : '値を変数に割り当てます';
        } else if (/=/.test(trimmed)) {
            type = '💾';
            explanation = '値の割り当て';
            detail = '変数や要素に値を代入します';
        } else if (/console\.|print\(|puts\s/.test(trimmed)) {
            type = '🖨️';
            explanation = '出力処理';
            detail = 'コンソールやログに値を出力します';
        }

        analysis.push({
            lineNum,
            content: trimmed.length > 100 ? trimmed.substring(0, 100) + '...' : trimmed,
            fullContent: trimmed,
            type,
            explanation,
            detail
        });
    });

    return analysis;
}

// Generate tips
function generateTips(code, analysis) {
    const tips = [];

    if (analysis.complexity > 4) {
        tips.push('複雑度が高いコードです。関数に分割することをお勧めします。');
    }

    if (analysis.comments === 0) {
        tips.push('コメントが少ないです。コードの意図をコメントで説明しましょう。');
    }

    if (analysis.lines > 100) {
        tips.push('ファイルが長いです。機能ごとにファイルを分割することを検討してください。');
    }

    if (/var\s+\w+/.test(code)) {
        tips.push('`var`を使用しています。`let`や`const`の使用をお勧めします（JavaScript）。');
    }

    if (!/^[\s]*\/\/|^[\s]*#/.test(code.split('\n')[0])) {
        tips.push('ファイルの先頭にコメントを追加して、ファイルの説明を書きましょう。');
    }

    return tips.length > 0 ? tips : ['コード品質が良いです。このまま進めましょう。'];
}

// Display results
function displayResults(code) {
    const analysis = analyzeCode(code);
    const lineAnalysis = analyzeLines(code);
    const tips = generateTips(code, analysis);

    // Summary
    document.getElementById('summary').textContent = 
        `${analysis.icon} ${analysis.language}で書かれたコードです。${analysis.lines}行、${analysis.functions}個の関数が含まれています。`;

    // Language info
    document.getElementById('languageInfo').innerHTML = `
        <div class="info-item">
            <div class="info-label">言語</div>
            <div class="info-value">${analysis.icon} ${analysis.language}</div>
        </div>
        <div class="info-item">
            <div class="info-label">行数</div>
            <div class="info-value">${analysis.lines}</div>
        </div>
        <div class="info-item">
            <div class="info-label">関数数</div>
            <div class="info-value">${analysis.functions}</div>
        </div>
        <div class="info-item">
            <div class="info-label">複雑度</div>
            <div class="info-value">${'⭐'.repeat(analysis.complexity)}</div>
        </div>
    `;

    // Structure
    document.getElementById('structureInfo').innerHTML = lineAnalysis
        .filter(l => l.explanation === '関数定義' || l.explanation === 'クラス定義')
        .map(l => `
            <div class="structure-item">
                <div class="structure-icon">${l.type}</div>
                <div class="structure-content">
                    <div class="structure-name">${l.content}</div>
                    <div class="structure-type">${l.explanation}</div>
                </div>
            </div>
        `).join('') || '<p style="color: var(--text-muted);">構造が検出されませんでした。</p>';

    // Line by line - Display all lines with detailed explanation
    const lineByLineContainer = document.getElementById('lineByLine');
    const displayLimit = 100; // Show up to 100 lines
    const linesToShow = lineAnalysis.slice(0, displayLimit);
    const hasMoreLines = lineAnalysis.length > displayLimit;
    
    let html = linesToShow
        .map(l => `
            <div class="line-item">
                <div class="line-header">
                    <span class="line-number">L${l.lineNum}</span>
                    <span class="line-type-badge">${l.type} ${l.explanation}</span>
                </div>
                <div class="line-content-display"><code>${escapeHtml(l.content)}</code></div>
                <div class="line-detail">${l.detail}</div>
            </div>
        `).join('');
    
    if (hasMoreLines) {
        html += `<div style="padding: 15px; text-align: center; color: var(--text-muted); border-top: 1px solid var(--border); margin-top: 15px;">
            ... 他 ${lineAnalysis.length - displayLimit} 行
        </div>`;
    }
    
    lineByLineContainer.innerHTML = html;

    // Tips
    document.getElementById('tips').innerHTML = tips
        .map(t => `<li>${t}</li>`)
        .join('');

    // Show results
    placeholder.style.display = 'none';
    results.style.display = 'grid';
}

// Event listeners
codeInput.addEventListener('input', () => {
    const language = detectLanguage(codeInput.value);
    languageLabel.textContent = `言語: ${language}`;
});

analyzeBtn.addEventListener('click', () => {
    const code = codeInput.value.trim();
    if (!code) {
        alert('コードを入力してください');
        return;
    }
    displayResults(code);
});

clearBtn.addEventListener('click', () => {
    codeInput.value = '';
    languageLabel.textContent = '言語: 未検出';
    placeholder.style.display = 'block';
    results.style.display = 'none';
});

sampleBtn.addEventListener('click', () => {
    const sampleKeys = Object.keys(samples);
    const randomSample = samples[sampleKeys[Math.floor(Math.random() * sampleKeys.length)]];
    codeInput.value = randomSample;
    const language = detectLanguage(randomSample);
    languageLabel.textContent = `言語: ${language}`;
});
