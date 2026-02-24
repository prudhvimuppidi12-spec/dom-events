/* =========================
   STATE VARIABLES
========================= */
let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetScreen = false;

/* =========================
   CACHED ELEMENTS
========================= */
const calculator = document.querySelector('#calculator');
const display = document.querySelector('.display');

/* =========================
   UPDATE DISPLAY
========================= */
function updateDisplay() {
  display.innerText = currentInput;
}

/* =========================
   HANDLE NUMBER
========================= */
function handleNumber(number) {
  if (currentInput === '0' || shouldResetScreen) {
    currentInput = number;
    shouldResetScreen = false;
  } else {
    currentInput += number;
  }
}

/* =========================
   HANDLE OPERATOR
========================= */
function handleOperator(op) {
  if (operator !== null) {
    calculate();
  }

  previousInput = currentInput;
  operator = op;
  shouldResetScreen = true;
}

/* =========================
   CALCULATE
========================= */
function calculate() {
  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);

  if (isNaN(prev) || isNaN(current)) return;

  let result;

  switch (operator) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '*':
      result = prev * current;
      break;
    case '/':
      result = prev / current;
      break;
    default:
      return;
  }

  currentInput = result.toString();
  operator = null;
}

/* =========================
   CLEAR
========================= */
function clearCalculator() {
  currentInput = '0';
  previousInput = '';
  operator = null;
}

/* =========================
   EVENT DELEGATION
========================= */
calculator.addEventListener('click', function (event) {

  if (!event.target.classList.contains('button')) return;

  const value = event.target.innerText;

  // Number buttons
  if (event.target.classList.contains('number')) {
    handleNumber(value);
  }

  // Operator buttons
  if (event.target.classList.contains('operator')) {
    if (value === 'C') {
      clearCalculator();
    } else {
      handleOperator(value);
    }
  }

  // Equals button
  if (event.target.classList.contains('equals')) {
    calculate();
  }

  updateDisplay();
});

/* =========================
   INITIALIZE DISPLAY
========================= */
updateDisplay();