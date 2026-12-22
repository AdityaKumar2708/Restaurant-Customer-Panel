
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  Router,
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.scss'
})
export class Layout {

  sidebarOpen = true;
  darkMode = false;
  activeLink = 'Profile';

  constructor(private router: Router) {}

  menuItems = [
    {
      title: 'Dashboard',
      icon: '⌂',
      route: '/dashboard'
    },
    {
      title: 'Profile',
      icon: '👤',
      route: '/profile'
    },
    {
      title: 'Payment Modes',
      icon: '₹',
      route: '/profile/payment-modes'
    },
    {
      title: 'Your Orders',
      icon: '▤',
      route: '/profile/orders'
    },
    {
      title: 'Your Collections',
      icon: '♡',
      route: '/profile/collections'
    },
    {
      title: 'About Us',
      icon: 'ⓘ',
      route: '/profile/about'
    },
    {
      title: 'Settings',
      icon: '⚙',
      route: '/profile/settings'
    }
  ];

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  toggleDarkMode(): void {
    this.darkMode = !this.darkMode;
    document.body.classList.toggle('dark-theme', this.darkMode);
  }

  logout(): void {
    document.body.classList.remove('dark-theme');
    this.darkMode = false;

    // TODO: Firebase/Auth logout integration
    this.router.navigate(['/login']);
  }

}
