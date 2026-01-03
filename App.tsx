
import React, { useState, useEffect, useCallback } from 'react';
import POS from './components/POS';
import Inventory from './components/Inventory';
import DebtManagement from './components/DebtManagement';
import Reports from './components/Reports';
import Expenses from './components/Expenses';
import Settings from './components/Settings';
import CashDrawer from './components/CashDrawer';
import Transactions from './components/Transactions';
import { translations } from './locales';
import { MOCK_PRODUCTS, MOCK_EXPENSES, MOCK_CUSTOMERS, DEFAULT_CATEGORIES } from './constants';
import { 
  Product, Customer, PaymentMethod, CartItem, Transaction, BusinessUnit,
  StockInRecord, DebtRecord, CashRecord, CashAction, Expense, Income, ActionLog, AccountSource,
  ClosingRecord, SuspendedBill, Factory, FixedExpense
} from './types';

const App: React.FC = () => {
  const [lang, setLang] = useState<'th' | 'mm'>(() => {
    const saved = localStorage.getItem('pos_lang');
    // ป้องกันกรณี saved เป็นค่าอื่นที่ไม่ใช่ 'th' หรือ 'mm'
    return (saved === 'th' || saved === 'mm') ? saved : 'th';
  });
  
  const t = translations[lang] || translations.th;

  const [activeTab, setActiveTab] = useState<'pos' | 'inventory' | 'debt' | 'reports' | 'transactions' | 'cash' | 'expenses' | 'settings'>('pos');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [pin, setPin] = useState("");
  const [pendingTab, setPendingTab] = useState<any>(null);

  useEffect(() => {
    if (lang === 'mm') {
      setActiveTab('pos');
      setIsAuthorized(false);
    }
  }, [lang]);

  const handleTabChange = (tab: any) => {
    if (tab === 'pos') {
      setActiveTab(tab);
      setIsAuthorized(false); 
      return;
    }
    if (lang === 'mm') return;
    if (isAuthorized) {
      setActiveTab(tab);
    } else {
      setPendingTab(tab);
      setShowPinModal(true);
      setPin("");
    }
  };

  const handlePinSubmit = (digit?: string) => {
    const newPin = digit !== undefined ? pin + digit : pin;
    if (newPin.length === 4) {
      if (newPin === "9999") {
        setIsAuthorized(true);
        setActiveTab(pendingTab);
        setShowPinModal(false);
        setPin("");
      } else {
        alert(t.wrong_pin);
        setPin("");
      }
    } else {
      setPin(newPin);
    }
  };

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('pos_products');
    return saved ? JSON.parse(saved) : MOCK_PRODUCTS;
  });

  const [categories, setCategories] = useState<string[]>(() => {
    const saved = localStorage.getItem('pos_categories');
    return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
  });

  const [factories, setFactories] = useState<Factory[]>(() => {
    const saved = localStorage.getItem('pos_factories');
    return saved ? JSON.parse(saved) : [
      { id: 'factory-1', name: 'โรงงานปลากระป๋อง', paymentDays: [25] },
      { id: 'factory-2', name: 'โรงงานเย็บผ้า A', paymentDays: [15, 30] }
    ];
  });
  
  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('pos_customers');
    return saved ? JSON.parse(saved) : MOCK_CUSTOMERS;
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('pos_expenses');
    return saved ? JSON.parse(saved) : MOCK_EXPENSES;
  });

  const [fixedExpenses, setFixedExpenses] = useState<FixedExpense[]>(() => {
    const saved = localStorage.getItem('pos_fixed_expenses');
    return saved ? JSON.parse(saved) : [
      { id: 'fix-1', title: 'ค่าเช่าที่ร้านโชห่วย', amount: 3000, category: 'ค่าเช่า' as any, dueDay: 5, businessUnit: BusinessUnit.GROCERY },
      { id: 'fix-2', title: 'ค่าเน็ต + มือถือร้าน', amount: 800, category: 'ค่าน้ำ/ค่าไฟ' as any, dueDay: 15, businessUnit: BusinessUnit.GROCERY },
      { id: 'fix-3', title: 'ค่าไฟร้านรวม', amount: 0, category: 'ค่าไฟ' as any, dueDay: 5, businessUnit: BusinessUnit.GROCERY },
      { id: 'fix-4', title: 'ค่าน้ำร้านรวม', amount: 0, category: 'ค่าน้ำ' as any, dueDay: 5, businessUnit: BusinessUnit.GROCERY },
      { id: 'fix-5', title: 'ค่าแรงพนักงาน', amount: 9000, category: 'ค่าจ้างพนักงาน' as any, dueDay: 30, businessUnit: BusinessUnit.GROCERY },
      { id: 'fix-6', title: 'ค่าเก็บขยะเทศบาล', amount: 40, category: 'ค่าขยะ' as any, dueDay: 1, businessUnit: BusinessUnit.GROCERY }
    ];
  });

  const [incomes, setIncomes] = useState<Income[]>(() => {
    const saved = localStorage.getItem('pos_incomes');
    return saved ? JSON.parse(saved) : [];
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('pos_transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [closingHistory, setClosingHistory] = useState<ClosingRecord[]>(() => {
    const saved = localStorage.getItem('pos_closing_history');
    return saved ? JSON.parse(saved) : [];
  });

  const [cashRecords, setCashRecords] = useState<CashRecord[]>(() => {
    const saved = localStorage.getItem('pos_cash_records');
    return saved ? JSON.parse(saved) : [{ id: 'init', timestamp: new Date(), amount: 1000, type: CashAction.IN, reason: 'เงินทอนเริ่มต้น', businessUnit: BusinessUnit.GROCERY }];
  });

  const [actionLogs, setActionLogs] = useState<ActionLog[]>(() => {
    const saved = localStorage.getItem('pos_action_logs');
    return saved ? JSON.parse(saved) : [];
  });

  const [suspendedBills, setSuspendedBills] = useState<SuspendedBill[]>([]);

  const handleExport = useCallback(() => {
    const fullData = { products, customers, expenses, fixedExpenses, transactions, cashRecords, categories, factories, actionLogs, incomes, closingHistory };
    const dataStr = JSON.stringify(fullData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `Sabaidee_AutoBackup_${new Date().toISOString().replace(/:/g, '-')}.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    linkElement.remove();
  }, [products, customers, expenses, fixedExpenses, transactions, cashRecords, categories, factories, actionLogs, incomes, closingHistory]);

  const handleReset = () => {
    if (confirm(t.confirm_reset)) {
      handleExport();
      setTimeout(() => {
        localStorage.clear();
        window.location.reload();
      }, 1000);
    }
  };

  const handleCheckout = (cart: CartItem[], total: number, discount: number, paymentMethod: PaymentMethod, cashReceived: number = 0, transferReceived: number = 0, changeGiven: number = 0, customerId?: string) => {
    if (lang === 'mm' && paymentMethod === PaymentMethod.CREDIT) {
      alert("Credit system disabled in Staff Mode.");
      return;
    }
    const bUnit = cart[0]?.businessUnit || BusinessUnit.GROCERY;
    setProducts(prev => prev.map(p => {
      const itemsInCart = cart.filter(i => i.id === p.id);
      let deduction = 0;
      itemsInCart.forEach(i => deduction += i.isSplitSale ? (i.quantity / (p.itemsPerSplit || 1)) : i.quantity);
      return { ...p, stock: Math.max(0, p.stock - deduction) };
    }));
    if (paymentMethod === PaymentMethod.CREDIT && customerId) {
      setCustomers(prev => prev.map(c => c.id === customerId ? { 
        ...c, 
        currentDebt: c.currentDebt + total,
        debtHistory: [{ id: `TX-${Date.now()}`, timestamp: new Date(), amount: total, type: 'BORROW', items: cart.map(i=>i.name).join(', ') }, ...c.debtHistory]
      } : c));
    }
    const newTx: Transaction = { id: `TX-${Date.now()}`, timestamp: new Date(), items: cart, total, discount, paymentMethod, cashReceived, transferReceived, changeGiven, customerId, isVoided: false, businessUnit: bUnit };
    setTransactions(prev => [newTx, ...prev]);
    const netCashIn = cashReceived - changeGiven;
    if (netCashIn !== 0) {
      setCashRecords(prev => [{ id: `SALE-${Date.now()}`, timestamp: new Date(), amount: Math.abs(netCashIn), type: netCashIn > 0 ? CashAction.IN : CashAction.OUT, reason: `ขายบิล ${newTx.id}`, businessUnit: bUnit }, ...prev]);
    }
  };

  useEffect(() => {
    localStorage.setItem('pos_products', JSON.stringify(products));
    localStorage.setItem('pos_categories', JSON.stringify(categories));
    localStorage.setItem('pos_customers', JSON.stringify(customers));
    localStorage.setItem('pos_factories', JSON.stringify(factories));
    localStorage.setItem('pos_expenses', JSON.stringify(expenses));
    localStorage.setItem('pos_fixed_expenses', JSON.stringify(fixedExpenses));
    localStorage.setItem('pos_incomes', JSON.stringify(incomes));
    localStorage.setItem('pos_transactions', JSON.stringify(transactions));
    localStorage.setItem('pos_closing_history', JSON.stringify(closingHistory));
    localStorage.setItem('pos_cash_records', JSON.stringify(cashRecords));
    localStorage.setItem('pos_action_logs', JSON.stringify(actionLogs));
    localStorage.setItem('pos_lang', lang);
  }, [products, categories, customers, factories, expenses, fixedExpenses, incomes, transactions, closingHistory, cashRecords, actionLogs, lang]);

  const currentDaySales = {
    cash: transactions.filter(t => !t.isVoided).reduce((s, t) => s + (t.cashReceived - t.changeGiven), 0),
    promptpay: transactions.filter(t => !t.isVoided).reduce((s, t) => s + t.transferReceived, 0),
  };

  const navItems = [
    { id: 'pos', label: t.pos, icon: '🛍️' },
    { id: 'inventory', label: t.inventory, icon: '📦' },
    { id: 'debt', label: t.debt, icon: '📖' },
    { id: 'cash', label: t.cash, icon: '💰' },
    { id: 'expenses', label: t.expenses, icon: '💸' },
    { id: 'transactions', label: t.history, icon: '🧾' },
    { id: 'reports', label: t.reports, icon: '📊' }
  ].filter(item => lang === 'th' || item.id === 'pos');

  return (
    <div className="flex h-screen bg-[#f2f2f7] overflow-hidden text-[#1c1c1e]">
      {showPinModal && (
        <div className="fixed inset-0 bg-[#f2f2f7]/80 backdrop-blur-2xl z-[999] flex items-center justify-center animate-ios">
           <div className="w-[320px] flex flex-col items-center">
              <div className="w-16 h-16 bg-[#007aff] squircle flex items-center justify-center text-white text-2xl mb-6 shadow-xl shadow-blue-500/30">🔒</div>
              <h2 className="text-lg font-bold mb-2">{t.enter_pin}</h2>
              <div className="flex gap-4 mb-12">
                 {[0,1,2,3].map(i => (
                   <div key={i} className={`w-3.5 h-3.5 rounded-full border border-slate-300 transition-all duration-300 ${pin.length > i ? 'bg-[#1c1c1e] scale-110' : 'bg-transparent'}`}></div>
                 ))}
              </div>
              <div className="grid grid-cols-3 gap-5">
                 {[1,2,3,4,5,6,7,8,9].map(d => (
                   <button key={d} onClick={() => handlePinSubmit(d.toString())} className="w-16 h-16 rounded-full bg-white/60 border border-white flex items-center justify-center text-2xl font-medium active:bg-slate-200 transition-all">{d}</button>
                 ))}
                 <div className="w-16 h-16"></div>
                 <button onClick={() => handlePinSubmit("0")} className="w-16 h-16 rounded-full bg-white/60 border border-white flex items-center justify-center text-2xl font-medium active:bg-slate-200 transition-all">0</button>
                 <button onClick={() => {setShowPinModal(false); setPin("");}} className="w-16 h-16 rounded-full flex items-center justify-center text-rose-500 font-bold text-xs uppercase">✕</button>
              </div>
           </div>
        </div>
      )}

      <aside className="w-[280px] h-full glass-panel border-r border-slate-200/40 flex flex-col z-[100]">
        <div className="p-8 pt-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-gradient-to-tr from-[#007aff] to-[#5856d6] squircle flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <span className="text-xl font-bold">S</span>
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight leading-none">Sabaidee</h1>
              <p className="text-[10px] text-[#007aff] font-bold uppercase tracking-widest mt-0.5">Retail OS</p>
            </div>
          </div>
          <nav className="space-y-1">
            {navItems.map(item => (
              <button key={item.id} onClick={() => handleTabChange(item.id)} className={`w-full px-4 py-3 rounded-[14px] flex items-center gap-3 transition-all duration-200 active:scale-[0.98] ${activeTab === item.id ? 'bg-[#007aff] text-white ios-shadow' : 'text-[#8e8e93] hover:bg-slate-200/50 hover:text-[#1c1c1e]'}`}>
                <span className="text-xl">{item.icon}</span>
                <span className="text-sm font-semibold">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-8 space-y-4">
          <div className="flex p-1 bg-slate-200/50 rounded-xl">
             <button onClick={() => setLang('th')} className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold transition-all ${lang === 'th' ? 'bg-white shadow-sm' : 'text-slate-500'}`}>ไทย</button>
             <button onClick={() => setLang('mm')} className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold transition-all ${lang === 'mm' ? 'bg-white shadow-sm' : 'text-slate-500'}`}>ဗမာ</button>
          </div>
          {lang === 'th' && (
            <button onClick={() => handleTabChange('settings')} className={`w-full px-4 py-3 rounded-[14px] flex items-center gap-3 transition-all ${activeTab === 'settings' ? 'bg-slate-200 text-[#1c1c1e]' : 'text-[#8e8e93] hover:bg-slate-200/50'}`}>
              <span className="text-xl">⚙️</span>
              <span className="text-sm font-semibold">{t.settings}</span>
            </button>
          )}
        </div>
      </aside>

      <main className="flex-1 h-full overflow-hidden relative flex flex-col">
        <header className="h-[100px] flex items-center justify-between px-10 bg-white/40 backdrop-blur-xl border-b border-slate-200/20 shrink-0">
          <div className="flex items-center gap-4">
            {lang === 'mm' && <span className="px-3 py-1 bg-amber-100 text-amber-700 text-[10px] font-black rounded-lg uppercase tracking-widest border border-amber-200">Staff Mode 🔐</span>}
            {isAuthorized && <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black rounded-lg uppercase tracking-widest border border-emerald-200">Owner Access ✅</span>}
            <h2 className="text-3xl font-bold tracking-tighter capitalize">{t[activeTab as keyof typeof t] || activeTab}</h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-[10px] font-bold text-[#8e8e93] uppercase tracking-widest mb-1">{t.total_sales_today}</p>
              <p className="text-2xl font-black text-[#007aff] tracking-tighter leading-none">฿{(currentDaySales.cash + currentDaySales.promptpay).toLocaleString()}</p>
            </div>
          </div>
        </header>

        <section className="flex-1 overflow-hidden animate-ios">
          {activeTab === 'pos' && <POS lang={lang} products={products} categories={categories} customers={customers} onCheckout={handleCheckout} onQuickIncome={()=>{}} suspendedBills={suspendedBills} onSuspendBill={(c) => setSuspendedBills([...suspendedBills, {id: `SUS-${Date.now()}`, timestamp: new Date(), items: c}])} onResumeBill={(id) => { const b = suspendedBills.find(s=>s.id===id); setSuspendedBills(suspendedBills.filter(s=>s.id!==id)); return b?.items || []; }} onQuickAddProduct={()=>{}} />}
          {(lang === 'th' || isAuthorized) && (
            <>
              {activeTab === 'inventory' && <Inventory lang={lang} products={products} categories={categories} onAddProduct={(p)=>setProducts([{...p, id:`P-${Date.now()}`} as Product, ...products])} onUpdateProduct={(p)=>setProducts(products.map(pr=>pr.id===p.id?p:pr))} onAdjustStock={()=>{}} customers={customers} stockInRecords={[]} onStockIn={()=>{}} transactions={transactions} />}
              {activeTab === 'debt' && <DebtManagement factories={factories} customers={customers} onAddCustomer={(c)=>setCustomers([{...c, id:`C-${Date.now()}`, currentDebt:0, ownerDebtToSupplier:0, debtHistory:[]} as Customer, ...customers])} onReceivePayment={()=>{}} onPaySupplier={()=>{}} />}
              {activeTab === 'expenses' && (
                <Expenses 
                  lang={lang}
                  expenses={expenses} 
                  onAdd={(e)=>setExpenses([e as Expense, ...expenses])} 
                  onEdit={()=>{}} 
                  onDelete={(id)=>setExpenses(expenses.filter(e=>e.id!==id))} 
                  incomes={incomes} 
                  onAddIncome={(i)=>setIncomes([i as Income, ...incomes])} 
                  onEditIncome={()=>{}} 
                  onDeleteIncome={(id)=>setIncomes(incomes.filter(i=>i.id!==id))}
                  fixedExpenses={fixedExpenses}
                  onAddFixed={(f)=>setFixedExpenses([{...f, id: `FIX-${Date.now()}`} as FixedExpense, ...fixedExpenses])}
                  onPayFixed={(f) => {
                    const currentMonth = new Date().toISOString().slice(0, 7);
                    setExpenses([{ id: `FIX-PAY-${Date.now()}`, title: `จ่ายรายเดือน: ${f.title}`, amount: f.amount, category: f.category, source: AccountSource.CASH_DRAWER, date: new Date(), businessUnit: f.businessUnit }, ...expenses]);
                    setFixedExpenses(fixedExpenses.map(item => item.id === f.id ? { ...item, lastPaidMonth: currentMonth } : item));
                  }}
                  onDeleteFixed={(id)=>setFixedExpenses(fixedExpenses.filter(f=>f.id!==id))}
                />
              )}
              {activeTab === 'cash' && <CashDrawer lang={lang} records={cashRecords} dailySales={{...currentDaySales, credit:0}} onAddRecord={(r)=>setCashRecords([{...r, id: `CASH-${Date.now()}`, timestamp: new Date()}, ...cashRecords])} onDeleteRecord={()=>{}} onClosing={()=>{}} closingHistory={closingHistory} />}
              {activeTab === 'transactions' && <Transactions lang={lang} transactions={transactions} onVoid={(id)=>setTransactions(transactions.map(t=>t.id===id?{...t,isVoided:true}:t))} customers={customers} />}
              {activeTab === 'reports' && <Reports lang={lang} products={products} expenses={expenses} fixedExpenses={fixedExpenses} stockInRecords={[]} customers={customers} transactions={transactions} incomes={incomes} />}
              {activeTab === 'settings' && <Settings lang={lang} factories={factories} setFactories={setFactories} categories={categories} setCategories={setCategories} onUpdateCategory={()=>{}} onDeleteCategory={()=>{}} onAiOptimize={()=>{}} data={{products, customers, expenses, fixedExpenses, transactions, actionLogs, cashRecords, stockInRecords: [], incomes}} onImport={(d)=> { }} onReset={handleReset} onExport={handleExport} />}
            </>
          )}
        </section>
      </main>
    </div>
  );
};

export default App;
