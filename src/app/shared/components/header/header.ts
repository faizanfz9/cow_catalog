import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { filter } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [ButtonModule, RouterLink, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit {
  showAddButton: boolean = false;

  constructor(private router: Router) {}

  ngOnInit() {
    this.updateButtonVisibility(this.router.url);
    
    // To Listen to route changes
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.updateButtonVisibility(event.urlAfterRedirects);
      });
  }

  // To Update the button visibility
  private updateButtonVisibility(url: string) {
    const pathname = url.split('?')[0];
    this.showAddButton = pathname === '/' || pathname === '';
  }
}
