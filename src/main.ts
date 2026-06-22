// Demostracion de los 5 principios SOLID en la Reserva Ecologica "Vida Natural".

import { InventoryService } from './01-srp/after/inventory-service.js';
import { EmailNotificationService } from './01-srp/after/notification-service.js';
import { ProductManager } from './01-srp/after/product-manager.js';

import { EspecieApi } from './02-ocp/after/especie-api.js';
import { FetchHttpClient } from './02-ocp/after/adapters/fetch-http-client.js';

import { VehicleManager } from './03-lsp/after/vehicle-manager.js';
import { Camioneta } from './03-lsp/after/vehiculos/camioneta.js';
import { Bicicleta } from './03-lsp/after/vehiculos/bicicleta.js';
import { Dron } from './03-lsp/after/vehiculos/dron.js';

import { Aguila } from './04-isp/after/aves/aguila.js';
import { Pinguino } from './04-isp/after/aves/pinguino.js';

import { PostService } from './05-dip/after/post-service.js';
import { MySqlDatabase, MockDatabase } from './05-dip/after/database.js';

async function main(): Promise<void> {
  console.log('=== SRP ===');
  const productos = new ProductManager(new InventoryService(), new EmailNotificationService());
  productos.agregarProducto({ id: 'p1', nombre: 'Binoculares', stock: 10 });

  console.log('\n=== OCP ===');
  const api = new EspecieApi(new FetchHttpClient());
  console.log(await api.obtenerEspecie('condor-andino'));

  console.log('\n=== LSP ===');
  const flota = new VehicleManager();
  console.log(flota.recorrerFlota([new Camioneta(), new Bicicleta(), new Dron()]));

  console.log('\n=== ISP ===');
  console.log(new Aguila().volar());
  console.log(new Pinguino().nadar());

  console.log('\n=== DIP ===');
  new PostService(new MySqlDatabase()).publicar('Avistamiento de condor');
  const mock = new MockDatabase();
  new PostService(mock).publicar('Publicacion de prueba');
  console.log('Guardados en el mock:', mock.guardados);
}

main();
