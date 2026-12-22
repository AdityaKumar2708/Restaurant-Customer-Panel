import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface SavedCard {
  id: number;
  holder: string;
  lastFour: string;
  type: string;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile {

  constructor(private router: Router) {}

  // User State
  isLoggedIn = false;
  userName = 'Guest User';
  userEmail = 'customer@example.com';

  // Dark Mode
  darkMode = false;

  // Payment Form
  showCardForm = false;
  showUpiForm = false;

  // Card Form
  cardHolder = '';
  cardNumber = '';
  cardType = 'Visa';

  // UPI Form
  upiId = '';
  savedUpiId = '';

  // Saved Cards
  savedCards: SavedCard[] = [];

  // Payment Options
  paymentOptions = [
    {
      name: 'UPI',
      description: 'Google Pay, PhonePe or Paytm',
      icon: '₹'
    },
    {
      name: 'Credit / Debit Card',
      description: 'Use your saved or new card',
      icon: '▤'
    },
    {
      name: 'Cash at Counter',
      description: 'Pay directly at restaurant counter',
      icon: '◉'
    }
  ];

  // Back to Dashboard
  goBack(): void {
    this.router.navigate(['/dashboard']);
  }

  // Login
  login(): void {
    this.router.navigate(['/login']);
  }

  // Dark Mode
  toggleDarkMode(): void {
    this.darkMode = !this.darkMode;

    document.body.classList.toggle(
      'dark-theme',
      this.darkMode
    );
  }

  // Show Card Form
  addCard(): void {
    this.showCardForm = !this.showCardForm;
    this.showUpiForm = false;
  }

  // Save Card Demo
  saveCard(): void {
    const digits = this.cardNumber.replace(/\D/g, '');

    if (!this.cardHolder.trim()) {
      alert('Please enter card holder name.');
      return;
    }

    if (digits.length < 12 || digits.length > 19) {
      alert('Please enter a valid card number.');
      return;
    }

    this.savedCards.push({
      id: Date.now(),
      holder: this.cardHolder.trim(),
      lastFour: digits.slice(-4),
      type: this.cardType
    });

    this.cardHolder = '';
    this.cardNumber = '';
    this.showCardForm = false;

    alert('Card saved for demo.');
  }

  // Remove Card
  removeCard(id: number): void {
    this.savedCards = this.savedCards.filter(
      card => card.id !== id
    );
  }

  // Show UPI Form
  addUpi(): void {
    this.showUpiForm = !this.showUpiForm;
    this.showCardForm = false;
  }

  // Save UPI Demo
  saveUpi(): void {
    const upiPattern = /^[\w.-]+@[\w.-]+$/;

    if (!upiPattern.test(this.upiId.trim())) {
      alert('Please enter a valid UPI ID.');
      return;
    }

    this.savedUpiId = this.upiId.trim();
    this.upiId = '';
    this.showUpiForm = false;

    alert('UPI ID saved for demo.');
  }

  // Remove UPI
  removeUpi(): void {
    this.savedUpiId = '';
  }

  // Your Orders
  yourOrders(): void {
    if (!this.isLoggedIn) {
      this.login();
      return;
    }

    this.router.navigate(['/orders']);
  }

  // Your Collections
  yourCollections(): void {
    if (!this.isLoggedIn) {
      this.login();
      return;
    }

    this.router.navigate(['/collections']);
  }

  // About Us
  aboutUs(): void {
    this.router.navigate(['/about']);
  }

  // Settings
  settings(): void {
    this.router.navigate(['/settings']);
  }

  // Logout
  logout(): void {
    if (!this.isLoggedIn) {
      this.login();
      return;
    }

    const confirmLogout = confirm(
      'Are you sure you want to logout?'
    );

    if (confirmLogout) {
      this.isLoggedIn = false;
      this.userName = 'Guest User';
      this.userEmail = 'customer@example.com';

      this.router.navigate(['/dashboard']);
    }
  }
}
