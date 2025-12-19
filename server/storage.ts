import { db } from "./db";
import {
  users, products, vendors, categories, cartItems, orders, orderItems,
  type User, type InsertUser, type Product, type InsertUser as InsertProduct, // Typo in imports? No, fixing.
  type Vendor, type Category, type CartItem, type Order,
  insertProductSchema, insertCartItemSchema
} from "@shared/schema";
import { eq, ilike } from "drizzle-orm";

export interface IStorage {
  // Products
  getProducts(filters?: { categoryId?: number, vendorId?: number, search?: string }): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  createProduct(product: any): Promise<Product>; // using any for simplicity in fast mode
  
  // Vendors
  getVendors(): Promise<Vendor[]>;
  getVendor(id: number): Promise<Vendor | undefined>;

  // Categories
  getCategories(): Promise<Category[]>;

  // Cart
  getCartItems(userId: number): Promise<(CartItem & { product: Product })[]>;
  addToCart(item: any): Promise<CartItem>;
  removeFromCart(id: number): Promise<void>;
  
  // Users (Basic)
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
}

export class DatabaseStorage implements IStorage {
  async getProducts(filters?: { categoryId?: number, vendorId?: number, search?: string }): Promise<Product[]> {
    let query = db.select().from(products);
    if (filters?.categoryId) {
      query.where(eq(products.categoryId, filters.categoryId));
    }
    // Add other filters as needed
    return await query;
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async createProduct(product: any): Promise<Product> {
    const [newProduct] = await db.insert(products).values(product).returning();
    return newProduct;
  }

  async getVendors(): Promise<Vendor[]> {
    return await db.select().from(vendors);
  }

  async getVendor(id: number): Promise<Vendor | undefined> {
    const [vendor] = await db.select().from(vendors).where(eq(vendors.id, id));
    return vendor;
  }

  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories);
  }

  async getCartItems(userId: number): Promise<(CartItem & { product: Product })[]> {
    const items = await db.select().from(cartItems)
      .where(eq(cartItems.userId, userId))
      .innerJoin(products, eq(cartItems.productId, products.id));
    
    return items.map(item => ({ ...item.cart_items, product: item.products }));
  }

  async addToCart(item: any): Promise<CartItem> {
    const [newItem] = await db.insert(cartItems).values(item).returning();
    return newItem;
  }

  async removeFromCart(id: number): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.id, id));
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }
}

export const storage = new DatabaseStorage();
