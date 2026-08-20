/**
 * ============================================================================
 * CAPSTONE PROJECT: REAL-WORLD E-COMMERCE CHECKOUT PIPELINE
 * ============================================================================
 * 
 * 🎯 HOW ALL 4 CONCEPTS WORK TOGETHER:
 * 1. UNIONS: Order State Machine & Payment Methods
 * 2. INTERSECTIONS: Composing Base Entities with Domain Models & Audit Timestamps
 * 3. GENERICS: Reusable In-Memory Repository & Result Envelope
 * 4. UTILITIES: Pick for previews, Omit for DTOs, Record for Status Handlers
 */

// ----------------------------------------------------------------------------
// 1. BASE ENTITIES & INTERSECTIONS
// ----------------------------------------------------------------------------
export type BaseEntity = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
};

export type Product = {
  name: string;
  price: number;
  sku: string;
};

// Intersection: StoredProduct has DB metadata
export type StoredProduct = Product & BaseEntity;

// ----------------------------------------------------------------------------
// 2. UTILITY TYPES (DTOs & Cards)
// ----------------------------------------------------------------------------
// When creating a product, we don't have DB metadata yet:
export type CreateProductDTO = Omit<StoredProduct, "id" | "createdAt" | "updatedAt">;

// Lightweight preview card:
export type ProductSummary = Pick<StoredProduct, "id" | "name" | "price">;

// ----------------------------------------------------------------------------
// 3. UNIONS & DISCRIMINATED STATE MACHINE
// ----------------------------------------------------------------------------
export type PaymentMethod = "credit_card" | "paypal" | "crypto";

export type CartPendingState = {
  status: "idle_cart";
  itemCount: number;
};

export type ProcessingPaymentState = {
  status: "processing";
  method: PaymentMethod;
  totalAmount: number;
};

export type OrderSuccessState = {
  status: "order_confirmed";
  orderId: string;
  paidAmount: number;
  trackingCode: string;
};

export type OrderFailedState = {
  status: "order_failed";
  reason: string;
  retryAllowed: boolean;
};

export type CheckoutState =
  | CartPendingState
  | ProcessingPaymentState
  | OrderSuccessState
  | OrderFailedState;

// ----------------------------------------------------------------------------
// 4. GENERICS: Type-Safe Repository
// ----------------------------------------------------------------------------
export class DatabaseRepository<T extends BaseEntity> {
  private items: Map<string, T> = new Map();

  create(item: Omit<T, "id" | "createdAt" | "updatedAt">): T {
    const id = `item_${Math.random().toString(36).substring(2, 9)}`;
    const now = new Date();
    const fullEntity = {
      ...item,
      id,
      createdAt: now,
      updatedAt: now,
    } as unknown as T;

    this.items.set(id, fullEntity);
    return fullEntity;
  }

  getById(id: string): T | undefined {
    return this.items.get(id);
  }

  getAll(): T[] {
    return Array.from(this.items.values());
  }
}

// ----------------------------------------------------------------------------
// 5. THE RUNNER & DISPATCHER
// ----------------------------------------------------------------------------
function handleCheckoutStatus(state: CheckoutState): string {
  switch (state.status) {
    case "idle_cart":
      return `🛒 Shopping cart has ${state.itemCount} items ready for checkout.`;
    case "processing":
      return `💳 Processing $${state.totalAmount.toFixed(2)} via ${state.method}...`;
    case "order_confirmed":
      return `🎉 Order ${state.orderId} Confirmed! Track at: ${state.trackingCode}`;
    case "order_failed":
      return `❌ Payment Failed: ${state.reason} (Can Retry: ${state.retryAllowed})`;
    default:
      const _exhaustive: never = state;
      return _exhaustive;
  }
}

// ----------------------------------------------------------------------------
// EXECUTION & DEMO
// ----------------------------------------------------------------------------
console.log("=== CAPSTONE E-COMMERCE DEMO ===");

// 1. Initialize generic product repository
const productRepo = new DatabaseRepository<StoredProduct>();

const monitor = productRepo.create({
  name: "4K IPS Monitor 27-inch",
  price: 349.99,
  sku: "DISP-4K-27",
});

console.log("👉 Saved Product in DB:", monitor);

// 2. Simulate Checkout Lifecycle
const states: CheckoutState[] = [
  { status: "idle_cart", itemCount: 1 },
  { status: "processing", method: "credit_card", totalAmount: monitor.price },
  {
    status: "order_confirmed",
    orderId: "ORD-98231",
    paidAmount: monitor.price,
    trackingCode: "TRK-FEDEX-998822",
  },
];

states.forEach((s) => console.log(handleCheckoutStatus(s)));
