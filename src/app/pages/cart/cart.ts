
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface CartItem {
  id: number;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  variant: string;
  addons: string[];
  type: 'veg' | 'nonveg';
  note: string;
}

interface Coupon {
  code: string;
  description: string;
  discount: number;
  minOrder: number;
}

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class Cart {

  constructor(private router: Router) {}

  cartItems: CartItem[] = [
    {
      id: 1,
      name: 'Margherita Pizza',
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300',
      price: 249,
      originalPrice: 299,
      quantity: 1,
      variant: 'Regular',
      addons: [],
      type: 'veg',
      note: ''
    },
    {
      id: 2,
      name: 'Classic Cheese Burger',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300',
      price: 179,
      quantity: 2,
      variant: 'Regular',
      addons: [],
      type: 'veg',
      note: ''
    }
  ];

  // Edit Item Popup
  showEditPopup = false;
  editingItem: CartItem | null = null;
  editQuantity = 1;
  editVariant = 'Regular';
  editNote = '';

  // Order Note Popup
  showNotePopup = false;
  orderNote = '';

  // Coupon
  showCouponPopup = false;
  couponCode = '';
  appliedCoupon: Coupon | null = null;
  couponMessage = '';

  availableCoupons: Coupon[] = [
    {
      code: 'WELCOME50',
      description: 'Get 50% off up to ₹100',
      discount: 50,
      minOrder: 199
    },
    {
      code: 'FOOD20',
      description: 'Flat 20% discount up to ₹150',
      discount: 20,
      minOrder: 299
    }
  ];

  // Payment
  paymentMode = 'UPI';
  paymentModes = ['UPI', 'Card', 'Cash'];

  // Bill
  get itemTotal(): number {
    return this.cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  get itemCount(): number {
    return this.cartItems.reduce(
      (sum, item) => sum + item.quantity,
      0
    );
  }

  get couponDiscount(): number {
    if (!this.appliedCoupon) return 0;

    if (this.itemTotal < this.appliedCoupon.minOrder) return 0;

    return Math.min(
      Math.round(this.itemTotal * this.appliedCoupon.discount / 100),
      150
    );
  }

  get deliveryCharge(): number {
    return this.itemTotal >= 499 ? 0 : 30;
  }

  get packagingCharge(): number {
    return 10;
  }

  get taxes(): number {
    return Math.round((this.itemTotal - this.couponDiscount) * 0.05);
  }

  get grandTotal(): number {
    return Math.max(
      0,
      this.itemTotal -
      this.couponDiscount +
      this.deliveryCharge +
      this.packagingCharge +
      this.taxes
    );
  }

  increaseQuantity(item: CartItem): void {
    item.quantity++;
  }

  decreaseQuantity(item: CartItem): void {
    if (item.quantity > 1) {
      item.quantity--;
    } else {
      this.removeItem(item);
    }
  }

  removeItem(item: CartItem): void {
    this.cartItems = this.cartItems.filter(
      cartItem => cartItem.id !== item.id
    );

    if (this.cartItems.length === 0) {
      this.appliedCoupon = null;
    }
  }

  openEditPopup(item: CartItem): void {
    this.editingItem = item;
    this.editQuantity = item.quantity;
    this.editVariant = item.variant;
    this.editNote = item.note;
    this.showEditPopup = true;
  }

  saveEdit(): void {
    if (!this.editingItem) return;

    this.editingItem.quantity = this.editQuantity;
    this.editingItem.variant = this.editVariant;
    this.editingItem.note = this.editNote;

    this.showEditPopup = false;
    this.editingItem = null;
  }

  closeEditPopup(): void {
    this.showEditPopup = false;
    this.editingItem = null;
  }

  openNotePopup(): void {
    this.showNotePopup = true;
  }

  saveOrderNote(): void {
    this.showNotePopup = false;
  }

  applyCoupon(): void {
    const code = this.couponCode.trim().toUpperCase();

    const coupon = this.availableCoupons.find(
      item => item.code === code
    );

    if (!coupon) {
      this.couponMessage = 'Invalid coupon code';
      return;
    }

    if (this.itemTotal < coupon.minOrder) {
      this.couponMessage = `Minimum order ₹${coupon.minOrder} required`;
      return;
    }

    this.appliedCoupon = coupon;
    this.couponMessage = `${coupon.code} applied successfully`;
    this.showCouponPopup = false;
  }

  selectCoupon(coupon: Coupon): void {
    this.couponCode = coupon.code;
    this.applyCoupon();
  }

  removeCoupon(): void {
    this.appliedCoupon = null;
    this.couponCode = '';
    this.couponMessage = '';
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }

  addMoreItems(): void {
    this.router.navigate(['/menu']);
  }

  shareCart(): void {
    const text = `My FoodHub Cart\n${this.cartItems.map(item =>
      `${item.name} x ${item.quantity}`
    ).join('\n')}\nTotal: ₹${this.grandTotal}`;

    if (navigator.share) {
      navigator.share({
        title: 'My FoodHub Cart',
        text
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text);
      alert('Cart details copied');
    }
  }

  placeOrder(): void {
    if (this.cartItems.length === 0) {
      alert('Your cart is empty');
      return;
    }

    alert(
      `Order checkout\nPayment Mode: ${this.paymentMode}\nTotal: ₹${this.grandTotal}\nPayment integration will be connected later.`
    );
  }
}
