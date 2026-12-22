
import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Profile } from '../profile/profile';

interface FoodItem {
  id: number;
  name: string;
  category: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  prepTime: number;
  type: 'veg' | 'nonveg';
  bestseller?: boolean;
  description: string;
  ingredients: string[];
  quantity: number;
  saved: boolean;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Profile
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  searchText = '';
  vegOnly = false;
  activeCategory = 'All';
  activeFilter = 'All';
  cartCount = 0;
  cartTotal = 0;
  showItemDetails = false;
  selectedItem: FoodItem | null = null;
  showScrollTop = false;
  cartItems: FoodItem[] = [];

  categories = [
    { name: 'All', image: 'https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=200' },
    { name: 'Pizza', image: 'https://images.unsplash.com/photo- pizza?w=200' },
    { name: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200' },
    { name: 'Biryani', image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=200' },
    { name: 'Chinese', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=200' },
    { name: 'Desserts', image: 'https://images.unsplash.com/photo-1551024506-0?w=200' },
    { name: 'Drinks', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=200' }
  ];

  filters = [
    'All',
    'Bestseller',
    'Top Rated',
    'Previously Ordered',
    'Offers'
  ];

  foods: FoodItem[] = [
    {
      id: 1,
      name: 'Margherita Pizza',
      category: 'Pizza',
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=700',
      price: 249,
      originalPrice: 299,
      rating: 4.5,
      prepTime: 20,
      type: 'veg',
      bestseller: true,
      description: 'Classic Italian pizza topped with mozzarella cheese, fresh basil and our signature tomato sauce.',
      ingredients: ['Mozzarella', 'Tomato Sauce', 'Fresh Basil', 'Pizza Base'],
      quantity: 0,
      saved: false
    },
    {
      id: 2,
      name: 'Classic Cheese Burger',
      category: 'Burgers',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700',
      price: 179,
      rating: 4.3,
      prepTime: 15,
      type: 'veg',
      bestseller: true,
      description: 'A delicious burger with a crispy patty, cheese, fresh lettuce and special house sauce.',
      ingredients: ['Burger Bun', 'Cheese', 'Patty', 'Lettuce', 'House Sauce'],
      quantity: 0,
      saved: false
    },
    {
      id: 3,
      name: 'Chicken Dum Biryani',
      category: 'Biryani',
      image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=700',
      price: 299,
      originalPrice: 349,
      rating: 4.7,
      prepTime: 30,
      type: 'nonveg',
      bestseller: true,
      description: 'Aromatic basmati rice layered with juicy chicken and traditional dum biryani spices.',
      ingredients: ['Basmati Rice', 'Chicken', 'Yogurt', 'Biryani Spices'],
      quantity: 0,
      saved: false
    },
    {
      id: 4,
      name: 'Paneer Tikka',
      category: 'Indian',
      image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=700',
      price: 229,
      rating: 4.4,
      prepTime: 20,
      type: 'veg',
      description: 'Soft paneer cubes marinated in aromatic spices and grilled to perfection.',
      ingredients: ['Paneer', 'Yogurt', 'Spices', 'Capsicum'],
      quantity: 0,
      saved: false
    },
    {
      id: 5,
      name: 'Chocolate Brownie',
      category: 'Desserts',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700',
      price: 129,
      rating: 4.6,
      prepTime: 10,
      type: 'veg',
      description: 'Rich chocolate brownie with a soft, fudgy centre.',
      ingredients: ['Chocolate', 'Cocoa', 'Butter', 'Flour'],
      quantity: 0,
      saved: false
    },
    {
      id: 6,
      name: 'Crispy Chicken Burger',
      category: 'Burgers',
      image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=700',
      price: 219,
      rating: 4.5,
      prepTime: 18,
      type: 'nonveg',
      bestseller: true,
      description: 'Crispy fried chicken served with lettuce and creamy burger sauce.',
      ingredients: ['Chicken', 'Burger Bun', 'Lettuce', 'Sauce'],
      quantity: 0,
      saved: false
    },
    {
      id: 7,
      name: 'Veg Hakka Noodles',
      category: 'Chinese',
      image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=700',
      price: 189,
      rating: 4.2,
      prepTime: 15,
      type: 'veg',
      description: 'Stir-fried noodles with fresh vegetables and classic Indo-Chinese seasoning.',
      ingredients: ['Noodles', 'Carrot', 'Cabbage', 'Capsicum', 'Sauce'],
      quantity: 0,
      saved: false
    },
    {
      id: 8,
      name: 'Fresh Mojito',
      category: 'Drinks',
      image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=700',
      price: 99,
      rating: 4.1,
      prepTime: 5,
      type: 'veg',
      description: 'Refreshing mint and lime cooler served chilled.',
      ingredients: ['Mint', 'Lime', 'Soda', 'Sugar'],
      quantity: 0,
      saved: false
    }
  ];

  constructor(private router: Router) {}

  get filteredFoods(): FoodItem[] {
    return this.foods.filter(food => {
      const matchesSearch = food.name.toLowerCase().includes(this.searchText.toLowerCase());
      const matchesCategory = this.activeCategory === 'All' || food.category === this.activeCategory;
      const matchesVeg = !this.vegOnly || food.type === 'veg';

      let matchesFilter = true;

      if (this.activeFilter === 'Bestseller') {
        matchesFilter = !!food.bestseller;
      } else if (this.activeFilter === 'Top Rated') {
        matchesFilter = food.rating >= 4.5;
      } else if (this.activeFilter === 'Previously Ordered') {
        matchesFilter = food.id === 1 || food.id === 3;
      } else if (this.activeFilter === 'Offers') {
        matchesFilter = !!food.originalPrice;
      }

      return matchesSearch && matchesCategory && matchesVeg && matchesFilter;
    });
  }

  get discountPercent(): number {
    if (!this.selectedItem?.originalPrice) return 0;

    return Math.round(
      ((this.selectedItem.originalPrice - this.selectedItem.price) /
        this.selectedItem.originalPrice) * 100
    );
  }

  selectCategory(category: string): void {
    this.activeCategory = category;
  }

  selectFilter(filter: string): void {
    this.activeFilter = filter;
  }

  toggleSave(food: FoodItem): void {
    food.saved = !food.saved;
  }

  openItem(food: FoodItem): void {
    this.selectedItem = food;
    this.showItemDetails = true;
  }

  closeItem(): void {
    this.showItemDetails = false;
    this.selectedItem = null;
  }

  addToCart(food: FoodItem): void {
    food.quantity++;

    const existing = this.cartItems.find(item => item.id === food.id);

    if (!existing) {
      this.cartItems.push(food);
    }

    this.updateCart();
  }

  removeFromCart(food: FoodItem): void {
    if (food.quantity > 0) {
      food.quantity--;
    }

    if (food.quantity === 0) {
      this.cartItems = this.cartItems.filter(item => item.id !== food.id);
    }

    this.updateCart();
  }

  updateCart(): void {
    this.cartCount = this.cartItems.reduce((sum, item) => sum + item.quantity, 0);

    this.cartTotal = this.cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  scanTable(): void {
    this.router.navigate(['/scan-table']);
  }

  openCart(): void {
    this.router.navigate(['/cart']);
  }

  openProfile(): void {
    this.router.navigate(['/profile']);
  }

  openMenu(): void {
    this.router.navigate(['/menu']);
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.showScrollTop = window.scrollY > 350;
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
