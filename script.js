const calculadora = {
  displayValue: '0',
  firstOperand: null,
  waitingForSecondOperand: false,
  operator: null,

  inputDigit(digit) {
    if (this.waitingForSecondOperand) {
      this.displayValue = digit;
      this.waitingForSecondOperand = false;
    } else {
      this.displayValue = this.displayValue === '0' ? digit : this.displayValue + digit;
    }
  },

  inputDecimal() {
    if (this.waitingForSecondOperand) {
      this.displayValue = '0.';
      this.waitingForSecondOperand = false;
      return;
    }

    if (!this.displayValue.includes('.')) {
      this.displayValue += '.';
    }
  },

  handleOperator(nextOperator) {
    const inputValue = parseFloat(this.displayValue);

    if (this.operator && this.waitingForSecondOperand) {
      this.operator = nextOperator;
      return;
    }

    if (this.firstOperand === null) {
      this.firstOperand = inputValue;
    } else if (this.operator) {
      const result = this.performCalculation(this.firstOperand, inputValue, this.operator);
      this.displayValue = String(result);
      this.firstOperand = result;
    }

    this.waitingForSecondOperand = true;
    this.operator = nextOperator;
  },

  performCalculation(firstOperand, secondOperand, operator) {
    switch (operator) {
      case '+':
        return firstOperand + secondOperand;
      case '-':
        return firstOperand - secondOperand;
      case '*':
        return firstOperand * secondOperand;
      case '/':
        return secondOperand === 0 ? 'Erro' : firstOperand / secondOperand;
      default:
        return secondOperand;
    }
  },

  calculate() {
    if (!this.operator || this.waitingForSecondOperand) {
      return;
    }

    const secondOperand = parseFloat(this.displayValue);
    const result = this.performCalculation(this.firstOperand, secondOperand, this.operator);

    this.displayValue = String(result);
    this.firstOperand = null;
    this.operator = null;
    this.waitingForSecondOperand = false;
  },

  clear() {
    this.displayValue = '0';
    this.firstOperand = null;
    this.operator = null;
    this.waitingForSecondOperand = false;
  },

  updateDisplay() {
    const display = document.querySelector('.display');
    display.value = this.displayValue;
  }
};

function handleButtonClick(value) {
  switch (value) {
    case 'C':
      calculadora.clear();
      break;
    case '.':
      calculadora.inputDecimal();
      break;
    case '=':
      calculadora.calculate();
      break;
    case '+':
    case '-':
    case '*':
    case '/':
      calculadora.handleOperator(value);
      break;
    default:
      calculadora.inputDigit(value);
      break;
  }

  calculadora.updateDisplay();
}

document.querySelectorAll('.btn').forEach((button) => {
  button.addEventListener('click', () => {
    handleButtonClick(button.dataset.value);
  });
});
