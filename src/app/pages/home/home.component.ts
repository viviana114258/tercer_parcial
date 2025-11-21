import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MenuComponent } from '../../commons/menu/menu.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MenuComponent, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
    
  formData = {
    id: null,
    color: "",
    material: "",
    precio: null,
    imagen: ""
  };
  
  private http = inject(HttpClient);

  
  items: any[] = [];

  constructor() { 
    this.getCarrers();
  }

  
  getCarrers() {
    this.http.get<any[]>("http://localhost:8080/sillas")
      .subscribe({
        next: (data) => {
          this.items = data;
        },
        error: (err) => {
          console.error("Error al obtener sillas:", err);
        }
      });
  }

  
  remove(id: number) {
    this.http.delete("http://localhost:8080/sillas/" + id)
      .subscribe({
        next: () => {
         
          this.items = this.items.filter(item => item.id !== id);

          
        },
        error: (err) => {
          console.error("Error al eliminar:", err);
        }
      });
  }
  create() {
    const body = {
      color: this.formData.color,
      material: this.formData.material,
      precio: this.formData.precio
    };

    this.http.post("http://localhost:8080/sillas", body)
      .subscribe({
        next: (data: any) => {
          this.items.push(data);
          this.clearForm();
        },
        error: (err) => {
          console.error("Error al crear:", err);
        }
      });
  }

  
  edit(item: any) {
    this.formData = {
      id: item.id,
      color: item.color,
      material: item.material,
      precio: item.precio,
      imagen: item.imagen ?? ""
    };
  }

 
  update() {
    const body = {
      color: this.formData.color,
      material: this.formData.material,
      precio: this.formData.precio
    };

    this.http.put("http://localhost:8080/sillas/" + this.formData.id, body)
      .subscribe({
        next: (updatedItem: any) => {
          // Reemplazar en frontend
          this.items = this.items.map(i =>
            i.id === this.formData.id ? updatedItem : i
          );
          this.clearForm();
        },
        error: (err) => {
          console.error("Error al actualizar:", err);
        }
      });
  }

  // Limpiar formulario
  clearForm() {
    this.formData = {
      id: null,
      color: "",
      material: "",
      precio: null,
      imagen: ""
    };
  }


}

