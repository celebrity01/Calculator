const display = document.getElementById('display');

function appendToDisplay(input) {
    const lastChar = display.value.slice(-1);
    const operators = ['+', '-', '*', '/'];

    if (operators.includes(input) && operators.includes(lastChar)) {
        // Replace the last operator with the new one
        display.value = display.value.slice(0, -1) + input;
    } else {
        display.value += input;
    }
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    const expression = display.value;
    if (!expression) return;

    try {
        // Using Function constructor as a slightly better alternative to eval,
        // but still acknowledging its risks. For a simple calculator,
        // we'll implement a basic custom parser logic here.
        const result = solve(expression);
        display.value = result;
    } catch (error) {
        display.value = 'Error';
        setTimeout(clearDisplay, 1500);
    }
}

function solve(expression) {
    // Basic arithmetic solver to avoid eval()
    // It handles +, -, *, / with standard precedence

    // Tokenize the expression
    const tokens = expression.match(/(\d+\.?\d*)|([\+\-\*\/])/g);
    if (!tokens) return 'Error';

    // Handle multiplication and division first
    const intermediate = [];
    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];
        if (token === '*' || token === '/') {
            const prev = parseFloat(intermediate.pop());
            const next = parseFloat(tokens[++i]);
            if (token === '*') {
                intermediate.push(prev * next);
            } else {
                if (next === 0) throw new Error('Divide by zero');
                intermediate.push(prev / next);
            }
        } else {
            intermediate.push(token);
        }
    }

    // Handle addition and subtraction
    let result = parseFloat(intermediate[0]);
    for (let i = 1; i < intermediate.length; i += 2) {
        const operator = intermediate[i];
        const nextValue = parseFloat(intermediate[i + 1]);
        if (operator === '+') {
            result += nextValue;
        } else if (operator === '-') {
            result -= nextValue;
        }
    }

    // Round to avoid floating point issues (e.g., 0.1 + 0.2)
    return parseFloat(result.toFixed(10));
}
