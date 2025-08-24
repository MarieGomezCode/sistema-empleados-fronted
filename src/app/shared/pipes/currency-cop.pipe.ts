
// src/app/shared/pipes/currency-cop.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyCop',
  standalone: true
})
export class CurrencyConPipe implements PipeTransform {

  transform(value: number | null | undefined): string {
    if (value == null) return '$0';

    // Formatear número con separadores de miles
    const formattedValue = new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);

    return formattedValue;
  }
}