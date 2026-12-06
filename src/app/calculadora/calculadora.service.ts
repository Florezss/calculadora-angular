import { Injectable, signal } from '@angular/core';

export type Operador = '+' | '−' | '×' | '÷';

@Injectable({ providedIn: 'root' })
export class CalculadoraService {
  readonly display = signal('0');
  readonly error = signal('');

  private previousValue: number | null = null;
  private pendingOperator: Operador | null = null;
  private waitingForOperand = false;

  inputDigit(digit: string): void {
    this.clearError();

    if (this.waitingForOperand || this.display() === '0') {
      this.display.set(digit);
      this.waitingForOperand = false;
      return;
    }

    this.display.update((value) => value + digit);
  }

  inputDecimal(): void {
    this.clearError();

    if (this.waitingForOperand) {
      this.display.set('0.');
      this.waitingForOperand = false;
      return;
    }

    if (!this.display().includes('.')) {
      this.display.update((value) => value + '.');
    }
  }

  chooseOperator(operator: Operador): void {
    if (this.error()) {
      return;
    }

    const currentValue = Number(this.display());

    if (
      this.pendingOperator &&
      this.previousValue !== null &&
      !this.waitingForOperand
    ) {
      const result = this.calculate(
        this.previousValue,
        currentValue,
        this.pendingOperator,
      );

      if (result === null) {
        this.resetCalculation();
        return;
      }

      this.display.set(String(result));
      this.previousValue = result;
    } else {
      this.previousValue = currentValue;
    }

    this.pendingOperator = operator;
    this.waitingForOperand = true;
  }

  calculateResult(): void {
    if (!this.pendingOperator || this.previousValue === null || this.error()) {
      return;
    }

    const currentValue = Number(this.display());
    const result = this.calculate(
      this.previousValue,
      currentValue,
      this.pendingOperator,
    );

    if (result === null) {
      this.resetCalculation();
      return;
    }

    this.display.set(String(result));
    this.resetCalculation();
  }

  clear(): void {
    this.display.set('0');
    this.error.set('');
    this.resetCalculation();
  }

  private calculate(left: number, right: number, operator: Operador): number | null {
    if (operator === '÷' && right === 0) {
      this.error.set('No se puede dividir entre cero.');
      return null;
    }

    let result: number;
    switch (operator) {
      case '+':
        result = left + right;
        break;
      case '−':
        result = left - right;
        break;
      case '×':
        result = left * right;
        break;
      case '÷':
        result = left / right;
        break;
    }

    if (!Number.isFinite(result)) {
      this.error.set('El resultado no es válido.');
      return null;
    }

    return Number(result.toPrecision(15));
  }

  private clearError(): void {
    if (this.error()) {
      this.clear();
    }
  }

  private resetCalculation(): void {
    this.previousValue = null;
    this.pendingOperator = null;
    this.waitingForOperand = true;
  }
}
