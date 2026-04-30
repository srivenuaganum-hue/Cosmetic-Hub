import { db } from "./db";
import {
  users,
  products,
  vendors,
  categories,
  cartItems,
  orders,
  orderItems,
  type User,
  type InsertUser,
  type Product,
  type InsertProduct,
  type Vendor,
  type InsertVendor,
  type Category,
  type InsertCategory,
  type CartItem,
  type InsertCartItem,
  type Order,
  type InsertOrder,
} from "@shared/schema";
import { and, eq, ilike, desc } from "drizzle-orm";

export interface IStorage {
  // Products
  getProducts(filters?: {
    categoryId?: number;
    vendorId?: number;
    search?: string;
    featured?: boolean;
  }): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;

  // Vendors
  getVendors(): Promise<Vendor[]>;
  getVendor(id: number): Promise<Vendor | undefined>;
  createVendor(vendor: InsertVendor): Promise<Vendor>;

  // Categories
  getCategories(): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Cart
  getCartItems(userId: number): Promise<(CartItem & { product: Product })[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: number, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: number): Promise<void>;
  clearCart(userId: number): Promise<void>;

  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Orders
  createOrder(
    order: InsertOrder,
    items: { productId: number; quantity: number; priceAtPurchase: string }[],
  ): Promise<Order>;
  getOrders(userId: number): Promise<Order[]>;
}

export class DatabaseStorage implements IStorage {
  async getProducts(filters?: {
    categoryId?: number;
    vendorId?: number;
    search?: string;
    featured?: boolean;
  }): Promise<Product[]> {
    const conditions = [];
    if (filters?.categoryId) conditions.push(eq(products.categoryId, filters.categoryId));
    if (filters?.vendorId) conditions.push(eq(products.vendorId, filters.vendorId));
    if (filters?.search) conditions.push(ilike(products.name, `%${filters.search}%`));
    if (filters?.featured) conditions.push(eq(products.isFeatured, true));

    if (conditions.length > 0) {
      return await db
        .select()
        .from(products)
        .where(and(...conditions))
        .orderBy(desc(products.createdAt));
    }
    return await db.select().from(products).orderBy(desc(products.createdAt));
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async createProduct(product: InsertProduct): Promise<Product> {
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

  async createVendor(vendor: InsertVendor): Promise<Vendor> {
    const [newVendor] = await db.insert(vendors).values(vendor).returning();
    return newVendor;
  }

  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories);
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const [newCategory] = await db.insert(categories).values(category).returning();
    return newCategory;
  }

  async getCartItems(userId: number): Promise<(CartItem & { product: Product })[]> {
    const rows = await db
      .select()
      .from(cartItems)
      .where(eq(cartItems.userId, userId))
      .innerJoin(products, eq(cartItems.productId, products.id));

    return rows.map((row) => ({ ...row.cart_items, product: row.products }));
  }

  async addToCart(item: InsertCartItem): Promise<CartItem> {
    // If item with same product+user already exists, update quantity
    if (item.userId && item.productId) {
      const [existing] = await db
        .select()
        .from(cartItems)
        .where(
          and(eq(cartItems.userId, item.userId), eq(cartItems.productId, item.productId)),
        );
      if (existing) {
        const [updated] = await db
          .update(cartItems)
          .set({ quantity: existing.quantity + (item.quantity ?? 1) })
          .where(eq(cartItems.id, existing.id))
          .returning();
        return updated;
      }
    }
    const [newItem] = await db.insert(cartItems).values(item).returning();
    return newItem;
  }

  async updateCartItem(id: number, quantity: number): Promise<CartItem | undefined> {
    const [updated] = await db
      .update(cartItems)
      .set({ quantity })
      .where(eq(cartItems.id, id))
      .returning();
    return updated;
  }

  async removeFromCart(id: number): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.id, id));
  }

  async clearCart(userId: number): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.userId, userId));
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }

  async createOrder(
    order: InsertOrder,
    items: { productId: number; quantity: number; priceAtPurchase: string }[],
  ): Promise<Order> {
    const [newOrder] = await db.insert(orders).values(order).returning();
    if (items.length > 0) {
      await db
        .insert(orderItems)
        .values(items.map((it) => ({ ...it, orderId: newOrder.id })));
    }
    return newOrder;
  }

  async getOrders(userId: number): Promise<Order[]> {
    return await db
      .select()
      .from(orders)
      .where(eq(orders.userId, userId))
      .orderBy(desc(orders.createdAt));
  }
}

export const storage = new DatabaseStorage();
