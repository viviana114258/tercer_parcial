import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MenuComponent } from "../../commons/menu/menu.component";

// --- INTERFACES (Definiciones de Tipos) ---

/** Define la estructura esperada para el Proveedor */
interface Proveedor {
    idProveedor: number | null;
}

/** Define la estructura completa para la Silla */
interface Silla {
    // Usamos 'number | null' porque 'id' es 'null' al crear
    id: number | null; 
    color: string;
    material: string;
    // Usamos 'number | null' para que acepte 'null' en el formulario inicial
    precio: number | null;
    imagen: string;
    // La API devuelve el objeto Proveedor completo
    proveedor: Proveedor;
}

/** * Define la estructura del formulario de entrada.
 * Es casi idéntica a Silla, pero aplanamos el idProveedor
 * para el binding del [(ngModel)] del formulario.
 */
interface FormDataSilla {
    id: number | null;
    color: string;
    material: string;
    precio: number | null;
    imagen: string;
    idProveedor: number | null; // Aplanamos esta propiedad para el formulario
}

// ---------------------------------------------

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, MenuComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  private http = inject(HttpClient);
    
  // Ahora items es un array de objetos Silla
  items: Silla[] = [];
  
  // Ahora formData usa la nueva interfaz FormDataSilla
  formData: FormDataSilla = {
    id: null,
    color: '',
    material: '',
    precio: null,
    imagen: '',
    idProveedor: null
  };

  constructor() {}

  ngOnInit() {
    this.getSillas();
  }

  getSillas() {
    // Especificamos el tipo esperado de la respuesta HTTP
    this.http.get<Silla[]>("http://localhost:8080/sillas")
      .subscribe(data => this.items = data);
  }

  create() {
    // El cuerpo (body) de la solicitud POST debe coincidir con la interfaz Silla
    const body: Silla = {
      id: null, // El backend asigna el ID
      color: this.formData.color,
      material: this.formData.material,
      precio: this.formData.precio,
      imagen: this.formData.imagen,
      proveedor: { idProveedor: this.formData.idProveedor } // Estructura anidada para la API
    };

    this.http.post<Silla>("http://localhost:8080/sillas", body)
      .subscribe(data => {
        this.items.push(data);
        this.clearForm();
      });
  }

  // El argumento ahora es de tipo Silla
  edit(item: Silla) { 
    // Mapeamos la Silla (con objeto proveedor) a la estructura plana del formulario
    this.formData = {
      id: item.id,
      color: item.color,
      material: item.material,
      precio: item.precio,
      imagen: item.imagen,
      idProveedor: item.proveedor?.idProveedor || null // Usamos '?' para seguridad
    };
  }

  update() {
    // El cuerpo (body) de la solicitud PUT
    const body: Silla = {
      // Incluimos el ID de la silla que estamos actualizando
      id: this.formData.id,
      color: this.formData.color,
      material: this.formData.material,
      precio: this.formData.precio,
      imagen: this.formData.imagen,
      proveedor: { idProveedor: this.formData.idProveedor }
    };

    // El tipo esperado de la respuesta HTTP es Silla
    this.http.put<Silla>("http://localhost:8080/sillas/" + this.formData.id, body)
      .subscribe(updatedItem => {
        this.items = this.items.map(i =>
          // Usamos Silla para tipar i
          i.id === this.formData.id ? updatedItem : i as Silla 
        );
        this.clearForm();
      });
  }

  remove(id: number) {
    this.http.delete("http://localhost:8080/sillas/" + id)
      .subscribe(() => {
        // Usamos 'number' en el filtro, que es el tipo correcto para id
        this.items = this.items.filter((i: Silla) => i.id !== id);
      });
  }

  clearForm() {
    // Usamos el tipo FormDataSilla para asegurar la estructura
    this.formData = {
      id: null,
      color: '',
      material: '',
      precio: null,
      imagen: '',
      idProveedor: null
    };
  }
}