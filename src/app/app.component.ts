import { Component } from '@angular/core';
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],  // ❌ NO se usa 'imports' así en Angular 15+ a menos que uses Standalone Components
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'  // ❌ debe ser 'styleUrls' en plural
})
export class AppComponent {
  title = 'objeto-Silla';
}
