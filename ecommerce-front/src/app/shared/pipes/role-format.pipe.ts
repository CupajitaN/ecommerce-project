import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'roleFormat',
  standalone: true
})
export class RoleFormatPipe implements PipeTransform {
  private readonly roleMap: Record<string, string> = {
    admin: 'Administrador',
    cliente: 'Cliente',
  };

  transform(value: string): string {
    return this.roleMap[value.toLowerCase()] || value;
  }
}
