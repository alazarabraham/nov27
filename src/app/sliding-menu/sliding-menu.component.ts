import { Component, model } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedMaterialModule } from '../shared-material/shared-material.module';

@Component({
  selector: 'app-sliding-menu',
  imports: [CommonModule, SharedMaterialModule],
  templateUrl: './sliding-menu.component.html',
  styleUrl: './sliding-menu.component.css'
})
export class SlidingMenuComponent {
  opened = model<boolean>(false);

  close(): void {
    this.opened.set(false);
  }
}

