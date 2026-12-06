import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CalculadoraService, Operador } from './calculadora.service';

@Component({
  selector: 'app-calculadora',
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalculadoraComponent {
  private readonly calculadora = inject(CalculadoraService);

  protected readonly display = this.calculadora.display;
  protected readonly error = this.calculadora.error;

  protected inputDigit(digit: string): void {
    this.calculadora.inputDigit(digit);
  }

  protected inputDecimal(): void {
    this.calculadora.inputDecimal();
  }

  protected chooseOperator(operator: Operador): void {
    this.calculadora.chooseOperator(operator);
  }

  protected calculateResult(): void {
    this.calculadora.calculateResult();
  }

  protected clear(): void {
    this.calculadora.clear();
  }
}
