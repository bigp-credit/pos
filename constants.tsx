
import { Product, Customer, CustomerType, Expense, ExpenseCategory, AccountSource, BusinessUnit } from './types';

export const COLORS = {
  primary: '#2563eb',
  secondary: '#10b981',
  accent: '#f59e0b',
  danger: '#ef4444',
  background: '#f8fafc'
};

export const DEFAULT_CATEGORIES = [
  "⭐ ยอดนิยม", 
  "ทั้งหมด", 
  "ข้าวสาร/อาหารแห้ง", 
  "เครื่องดื่ม/น้ำปั่น", 
  "ขนม/ของทานเล่น", 
  "เครื่องปรุง/ซอส", 
  "ของใช้ในครัวเรือน", 
  "เครื่องเขียน/เบ็ดเตล็ด", 
  "ยาสามัญ/เวชภัณฑ์",
  "บุหรี่/สุรา", 
  "น้ำแข็ง/ของสด"
];

export const MOCK_PRODUCTS: Product[] = [
  { id: 'p1', name: 'น้ำดื่มสิงห์ 600มล', barcode: '8850999001010', category: 'เครื่องดื่ม/น้ำปั่น', price: 10, cost: 7, stock: 48, unit: 'ขวด', bulkUnit: 'ลัง', conversionFactor: 24, lowStockAlert: 10, isFavorite: true },
  { id: 'p2', name: 'น้ำแข็งหลอด (ถัง)', barcode: null, category: 'น้ำแข็ง/ของสด', price: 5, cost: 2, stock: 10, unit: 'ถัง', bulkUnit: 'กระสอบ', conversionFactor: 15, isLoose: true, lowStockAlert: 20, isFavorite: true },
  { id: 'p3', name: 'ไข่ไก่ เบอร์ 2', barcode: null, category: 'น้ำแข็ง/ของสด', price: 5, cost: 4.2, stock: 150, unit: 'ฟอง', bulkUnit: 'แผง', conversionFactor: 30, lowStockAlert: 60, isFavorite: true },
  { id: 'p4', name: 'บุหรี่ LM แดง (7.1)', barcode: '885010001234', category: 'บุหรี่/สุรา', price: 70, cost: 62, stock: 10, unit: 'ซอง', isSplitItem: true, splitUnitName: 'มวน', splitPrice: 5, itemsPerSplit: 20, lowStockAlert: 5, isFavorite: false },
  { id: 'p5', name: 'มาม่า รสต้มยำกุ้ง', barcode: '8850157400100', category: 'ข้าวสาร/อาหารแห้ง', price: 7, cost: 5.5, stock: 60, unit: 'ซอง', lowStockAlert: 20, isFavorite: true },
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 'f1', name: 'สมชาย พนักงานโรงงาน A', phone: '081-xxx-xxxx', currentDebt: 1200, ownerDebtToSupplier: 0, type: CustomerType.FACTORY_STAFF, factoryName: 'โรงงานปลากระป๋อง', paymentDays: [25], debtHistory: [] },
  { id: 'f2', name: 'มานี พนักงานโรงงาน A', phone: '082-xxx-xxxx', currentDebt: 450, ownerDebtToSupplier: 0, type: CustomerType.FACTORY_STAFF, factoryName: 'โรงงานปลากระป๋อง', paymentDays: [25], debtHistory: [] },
  { id: 's1', name: 'ยี่ปั๊วเฮียเล้ง (ส่งน้ำ)', phone: '02-xxx-xxxx', currentDebt: 0, ownerDebtToSupplier: 0, type: CustomerType.SUPPLIER, debtHistory: [] },
];

export const MOCK_EXPENSES: Expense[] = [
  { id: 'e1', title: 'ค่าไฟเดือน ธ.ค. (ประวัติ)', amount: 2450, category: ExpenseCategory.ELECTRICITY, source: AccountSource.BANK, date: new Date('2024-12-05'), businessUnit: BusinessUnit.GROCERY },
  { id: 'e2', title: 'ค่าน้ำเดือน ธ.ค. (ประวัติ)', amount: 420, category: ExpenseCategory.WATER, source: AccountSource.CASH_DRAWER, date: new Date('2024-12-05'), businessUnit: BusinessUnit.GROCERY },
  { id: 'e3', title: 'ค่าไฟเดือน ม.ค.', amount: 2500, category: ExpenseCategory.ELECTRICITY, source: AccountSource.BANK, date: new Date('2025-01-05'), businessUnit: BusinessUnit.GROCERY },
  { id: 'e4', title: 'ค่าน้ำเดือน ม.ค.', amount: 450, category: ExpenseCategory.WATER, source: AccountSource.CASH_DRAWER, date: new Date('2025-01-05'), businessUnit: BusinessUnit.GROCERY },
];
