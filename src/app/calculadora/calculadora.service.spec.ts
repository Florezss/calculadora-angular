import { CalculadoraService } from './calculadora.service';

describe('CalculadoraService', () => {
  let calculadora: CalculadoraService;

  beforeEach(() => {
    calculadora = new CalculadoraService();
  });

  it('adds decimal values without floating-point artifacts', () => {
    calculadora.inputDigit('0');
    calculadora.inputDecimal();
    calculadora.inputDigit('1');
    calculadora.chooseOperator('+');
    calculadora.inputDigit('0');
    calculadora.inputDecimal();
    calculadora.inputDigit('2');
    calculadora.calculateResult();

    expect(calculadora.display()).toBe('0.3');
  });

  it('evaluates chained operations from left to right', () => {
    calculadora.inputDigit('2');
    calculadora.chooseOperator('+');
    calculadora.inputDigit('3');
    calculadora.chooseOperator('×');
    calculadora.inputDigit('4');
    calculadora.calculateResult();

    expect(calculadora.display()).toBe('20');
  });

  it('supports subtraction, multiplication, and division', () => {
    const cases: { operator: '+' | '−' | '×' | '÷'; right: string; expected: string }[] = [
      { operator: '−', right: '3', expected: '4' },
      { operator: '×', right: '3', expected: '21' },
      { operator: '÷', right: '2', expected: '3.5' },
    ];

    for (const testCase of cases) {
      calculadora.clear();
      calculadora.inputDigit('7');
      calculadora.chooseOperator(testCase.operator);
      calculadora.inputDigit(testCase.right);
      calculadora.calculateResult();

      expect(calculadora.display()).toBe(testCase.expected);
    }
  });

  it('reports division by zero and recovers when a new number is entered', () => {
    calculadora.inputDigit('8');
    calculadora.chooseOperator('÷');
    calculadora.inputDigit('0');
    calculadora.calculateResult();

    expect(calculadora.error()).toBe('No se puede dividir entre cero.');

    calculadora.inputDigit('5');
    expect(calculadora.error()).toBe('');
    expect(calculadora.display()).toBe('5');
  });

  it('clears the display and any pending operation', () => {
    calculadora.inputDigit('9');
    calculadora.chooseOperator('+');
    calculadora.clear();
    calculadora.inputDigit('2');
    calculadora.calculateResult();

    expect(calculadora.display()).toBe('2');
  });
});
