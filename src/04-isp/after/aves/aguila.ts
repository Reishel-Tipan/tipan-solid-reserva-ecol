import { Ave, Voladora } from './capacidades.js';

// El aguila come y vuela. No implementa Nadadora, asi que no tiene nadar().
export class Aguila implements Ave, Voladora {
  comer(): string {
    return 'El aguila se alimenta.';
  }
  volar(): string {
    return 'El aguila vuela sobre la reserva.';
  }
}
