import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';
import { SlidingMenuComponent } from './sliding-menu/sliding-menu.component';

import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, SlidingMenuComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Vertigo');
  protected readonly menuOpen = signal(false);
  
  // Inject the service
  private breakpointObserver = inject(BreakpointObserver);

  // Define a Signal to track if the screen is mobile-sized (Handset)
  isMobile = toSignal(
    this.breakpointObserver.observe(Breakpoints.Handset).pipe(
      map(result => result.matches)
    ),
    { initialValue: false } // Start with a default value
  );

  onMenuToggle(): void {
    this.menuOpen.update(value => !value);
  }
}