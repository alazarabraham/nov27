import { Component, input, output } from '@angular/core';
import { SharedMaterialModule } from '../shared-material/shared-material.module';

@Component({
  selector: 'app-navbar',
  imports: [SharedMaterialModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  title = input.required<string>();
  menuToggle = output<void>();

  onMenuClick(): void {
    this.menuToggle.emit();
  }
}

