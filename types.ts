
export enum PaymentMethod {
  CASH = 'CASH',
  PROMPTPAY = 'PROMPTPAY',
  CREDIT = 'CREDIT',
  SPLIT = 'SPLIT'
}

export enum BusinessUnit {
  GROCERY = 'ร้านโชห่วย',
  NOODLE = 'ร้านก๋วยเตี๋ยว'
}

export enum AccountSource {
  CASH_DRAWER = 'เงินสดในเก๊ะ',
  BANK = 'เงินในบัญชี/โอน',
  EXTERNAL = 'เงินนอก (ไม่หักในเก๊ะ)'
}

export enum CustomerType {
  REGULAR = 'คนเซ็นทั่วไป',
  FACTORY_STAFF = 'คนเซ็นรายโรงงาน',
  SUPPLIER = 'ยี่ปั๊ว/ซัพพลายเออร์'
}

export interface Factory {
  id: string;
  name: string;
  paymentDays: number[];
}

export interface DebtRecord {
  id: string;
  timestamp: Date;
  amount: number;
  interest?: number;
  adjustment?: number;
  type: 'BORROW' | 'REPAY';
  items?: string;
  note?: string;
  source?: AccountSource;
}

export interface Product {
  id: string;
  name: string;
  burmeseName?: string;
  imageUrl?: string;
  barcode: string | null;
  category: string;
  price: number; 
  cost: number;  
  stock: number; 
  unit: string;  
  bulkUnit?: string;       
  conversionFactor?: number; 
  isSplitItem?: boolean;    
  splitUnitName?: string;   
  splitPrice?: number;      
  itemsPerSplit?: number;   
  isLoose?: boolean;       
  isFavorite?: boolean;
  displayOrder?: number; // เพิ่มฟิลด์ลำดับการแสดงผล
  lowStockAlert: number;
  businessUnit?: BusinessUnit;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  currentDebt: number;
  ownerDebtToSupplier: number;
  type: CustomerType;
  factoryName?: string;    
  paymentDays?: number[];
  debtHistory: DebtRecord[];
  supplierDebtHistory?: DebtRecord[];
}

export interface Transaction {
  id: string;
  timestamp: Date;
  items: any[];
  total: number;
  discount: number;
  paymentMethod: PaymentMethod;
  cashReceived: number;
  transferReceived: number;
  changeGiven: number;
  customerId?: string;
  isVoided: boolean;
  businessUnit: BusinessUnit;
}

export interface ClosingRecord {
  id: string;
  date: Date;
  actualCash: number;
  expectedCash: number;
  difference: number;
  totalSales: { cash: number; promptpay: number; credit: number; };
  notes: string;
  couponCount?: { [key: string]: number };
  snapshotTransactions: Transaction[];
  snapshotExpenses: Expense[];
}

export enum CashAction { IN = 'IN', OUT = 'OUT' }
export interface CashRecord {
  id: string;
  timestamp: Date;
  amount: number;
  type: CashAction;
  reason: string;
  businessUnit?: BusinessUnit;
}

export enum ExpenseCategory {
  ELECTRICITY = 'ค่าไฟ',
  WATER = 'ค่าน้ำ',
  RENT = 'ค่าเช่า',
  SALARY = 'ค่าจ้างพนักงาน',
  TRASH = 'ค่าขยะ',
  SUPPLIES = 'วัสดุสิ้นเปลือง',
  INGREDIENTS = 'วัตถุดิบประกอบอาหาร',
  LOSS = 'ขาดทุนสต็อก/เงินหาย',
  OTHER = 'อื่นๆ'
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  source: AccountSource;
  date: Date;
  businessUnit: BusinessUnit;
}

export interface FixedExpense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  dueDay: number; // วันที่ต้องจ่ายของทุกเดือน (1-31)
  businessUnit: BusinessUnit;
  lastPaidMonth?: string; // เก็บเป็น "YYYY-MM" เพื่อเช็คว่าเดือนนี้จ่ายหรือยัง
}

export interface Income {
  id: string;
  title: string;
  amount: number;
  category: IncomeCategory;
  source: AccountSource;
  date: Date;
  businessUnit: BusinessUnit;
}

export enum IncomeCategory {
  SCRAP = 'ขายขยะ/กระดาษลัง',
  SERVICE = 'ค่าบริการเสริม',
  REWARD = 'รางวัล/เงินสนับสนุน',
  FOUND = 'เงินเกิน/พบสต็อกเพิ่ม',
  OTHER = 'อื่นๆ'
}

export interface CartItem extends Product {
  quantity: number;
  isSplitSale?: boolean;
  notes?: string;
}

export interface SuspendedBill {
  id: string;
  timestamp: Date;
  items: CartItem[];
}

export interface StockInRecord {
  id: string;
  productId: string;
  productName: string;
  supplierId: string;
  supplierName: string;
  quantity: number;        
  unitCost: number;        
  totalCost: number;
  paymentStatus: 'PAID' | 'CREDIT';
  timestamp: Date;
}

export interface StockAdjustment {
  id: string;
  timestamp: Date;
  productId: string;
  productName: string;
  systemStock: number;
  actualStock: number;
  difference: number;
  lossValue: number;
  reason: string;
}

export interface ActionLog {
  id: string;
  timestamp: Date;
  module: 'POS' | 'INVENTORY' | 'DEBT' | 'EXPENSE' | 'INCOME' | 'CASH' | 'SYSTEM' | 'SETTING';
  action: 'ADD' | 'UPDATE' | 'DELETE' | 'VOID' | 'IMPORT' | 'RESET' | 'ADJUST';
  details: string;
  amount?: number;
}
