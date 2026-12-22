
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface FoodItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVeg: boolean;
  isBestSeller: boolean;
  preparationTime: number;
}

interface CartItem {
  food: FoodItem;
  quantity: number;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.html',
  styleUrl: './menu.scss'
})
export class Menu {

  isLoggedIn = false;

  searchText = '';
  selectedCategory = 'All';

  showItemPopup = false;
  selectedItem: FoodItem | null = null;

  cartItems: CartItem[] = [];

  categories = [
    'All',
    'Starters',
    'Main Course',
    'Pizza',
    'Burger',
    'Beverages',
    'Desserts'
  ];

  foodItems: FoodItem[] = [
    {
      id: 1,
      name: 'Classic Margherita Pizza',
      description: 'Fresh mozzarella, tomato sauce and Italian herbs.',
      price: 249,
      image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600',
      category: 'Pizza',
      isVeg: true,
      isBestSeller: true,
      preparationTime: 15
    },
    {
      id: 2,
      name: 'Farmhouse Pizza',
      description: 'Loaded with capsicum, onion, tomato and cheese.',
      price: 349,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600',
      category: 'Pizza',
      isVeg: true,
      isBestSeller: true,
      preparationTime: 20
    },
    {
      id: 3,
      name: 'Classic Cheese Burger',
      description: 'Crispy patty, cheese, lettuce and signature sauce.',
      price: 199,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
      category: 'Burger',
      isVeg: true,
      isBestSeller: true,
      preparationTime: 12
    },
    {
      id: 4,
      name: 'Crispy Chicken Burger',
      description: 'Crispy chicken patty with fresh lettuce and mayo.',
      price: 249,
      image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600',
      category: 'Burger',
      isVeg: false,
      isBestSeller: true,
      preparationTime: 15
    },
    {
      id: 5,
      name: 'Paneer Tikka',
      description: 'Tandoor grilled paneer with aromatic spices.',
      price: 229,
      image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600',
      category: 'Starters',
      isVeg: true,
      isBestSeller: false,
      preparationTime: 18
    },
    {
      id: 6,
      name: 'Chicken Tikka',
      description: 'Juicy chicken pieces marinated in Indian spices.',
      price: 299,
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600',
      category: 'Starters',
      isVeg: false,
      isBestSeller: false,
      preparationTime: 20
    },
    {
      id: 7,
      name: 'Paneer Butter Masala',
      description: 'Paneer in a creamy tomato and butter gravy.',
      price: 279,
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600',
      category: 'Main Course',
      isVeg: true,
      isBestSeller: true,
      preparationTime: 20
    },
    {
      id: 8,
      name: 'Chicken Biryani',
      description: 'Aromatic basmati rice cooked with seasoned chicken.',
      price: 329,
      image: 'https://images.unsplash.com/photo-1563379091339-03246963d51a?w=600',
      category: 'Main Course',
      isVeg: false,
      isBestSeller: true,
      preparationTime: 25
    },
    {
      id: 9,
      name: 'Cold Coffee',
      description: 'Chilled creamy coffee with a smooth finish.',
      price: 129,
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600',
      category: 'Beverages',
      isVeg: true,
      isBestSeller: false,
      preparationTime: 5
    },
    {
      id: 10,
      name: 'Chocolate Brownie',
      description: 'Rich chocolate brownie served warm.',
      price: 149,
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600',
      category: 'Desserts',
      isVeg: true,
      isBestSeller: false,
      preparationTime: 8
    }
  ];

  previousOrders: FoodItem[] = [
    this.foodItems[0],
    this.foodItems[2],
    this.foodItems[8]
  ];

  constructor(private router: Router) {}

  get featuredItems(): FoodItem[] {
    return this.isLoggedIn
      ? this.previousOrders
      : this.foodItems.filter(item => item.isBestSeller);
  }

  get featuredTitle(): string {
    return this.isLoggedIn ? 'Order Again' : 'Best Sellers';
  }

  get featuredSubtitle(): string {
    return this.isLoggedIn
      ? 'Your previous favourites'
      : 'Most loved dishes by our customers';
  }

  get filteredItems(): FoodItem[] {
    return this.foodItems.filter(item => {
      const matchesCategory =
        this.selectedCategory === 'All' ||
        item.category === this.selectedCategory;

      const matchesSearch =
        item.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        item.description.toLowerCase().includes(this.searchText.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }

  get cartCount(): number {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  get cartTotal(): number {
    return this.cartItems.reduce(
      (total, item) => total + item.food.price * item.quantity,
      0
    );
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
  }

  openItem(item: FoodItem): void {
    this.selectedItem = item;
    this.showItemPopup = true;
  }

  closeItemPopup(): void {
    this.showItemPopup = false;
    this.selectedItem = null;
  }

  addToCart(item: FoodItem): void {
    const existing = this.cartItems.find(cartItem => cartItem.food.id === item.id);

    if (existing) {
      existing.quantity++;
    } else {
      this.cartItems.push({
        food: item,
        quantity: 1
      });
    }
  }

  increaseQuantity(item: FoodItem): void {
    const cartItem = this.cartItems.find(cartItem => cartItem.food.id === item.id);

    if (cartItem) {
      cartItem.quantity++;
    }
  }

  decreaseQuantity(item: FoodItem): void {
    const cartItem = this.cartItems.find(cartItem => cartItem.food.id === item.id);

    if (!cartItem) return;

    cartItem.quantity--;

    if (cartItem.quantity <= 0) {
      this.cartItems = this.cartItems.filter(cartItem => cartItem.food.id !== item.id);
    }
  }

  getItemQuantity(item: FoodItem): number {
    return this.cartItems.find(cartItem => cartItem.food.id === item.id)?.quantity || 0;
  }

  openCart(): void {
    this.router.navigate(['/cart']);
  }
}
