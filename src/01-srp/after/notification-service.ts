// Unica responsabilidad: notificar. La abstraccion permite cambiar el canal
// (Email, WhatsApp, etc.) sin tocar la logica de inventario.

export interface NotificationService {
  enviar(asunto: string, mensaje: string): void;
}

export class EmailNotificationService implements NotificationService {
  constructor(private readonly destinatario = 'admin@vidanatural.org') {}

  enviar(asunto: string, mensaje: string): void {
    console.log(`[EMAIL] Para: ${this.destinatario}`);
    console.log(`[EMAIL] Asunto: ${asunto}`);
    console.log(`[EMAIL] Cuerpo: ${mensaje}`);
  }
}
