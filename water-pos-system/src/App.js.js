import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  Truck, 
  Wallet, 
  FileText, 
  Settings, 
  Plus, 
  Minus, 
  Trash2, 
  Printer, 
  Search,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  UserPlus,
  Download,
  Upload,
  Save,
  BarChart,
  TrendingUp,
  Calendar,
  CreditCard,
  Phone,
  MapPin,
  Home,
  Package2,
  UserCircle,
  Shield,
  Clock,
  CheckCircle,
  XCircle,
  Edit,
  Eye,
  Filter,
  Database,
  RefreshCw,
  Hash
} from 'lucide-react';

// ==================== نظام التخزين المحلي ====================
const storage = {
  save: (key, data) => {
    localStorage.setItem(`waterpos_${key}`, JSON.stringify(data));
  },
  
  load: (key, defaultValue = []) => {
    const data = localStorage.getItem(`waterpos_${key}`);
    return data ? JSON.parse(data) : defaultValue;
  },
  
  exportData: () => {
    const data = {};
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith('waterpos_')) {
        data[key.replace('waterpos_', '')] = JSON.parse(localStorage.getItem(key));
      }
    });
    return JSON.stringify(data, null, 2);
  },
  
  importData: (jsonString) => {
    try {
      const data = JSON.parse(jsonString);
      Object.keys(data).forEach(key => {
        localStorage.setItem(`waterpos_${key}`, JSON.stringify(data[key]));
      });
      return true;
    } catch (error) {
      return false;
    }
  },
  
  clearAll: () => {
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith('waterpos_')) {
        localStorage.removeItem(key);
      }
    });
  }
};

// ==================== إعدادات المحل ====================
const STORE_CONFIG = {
  name: "ثلاجة أبو حسين للتجارة والتبريد",
  address: "صنعاء - حي النهضة - جوار مطعم التعزي للعصيد",
  phone: "771366418",
  currency: "ريال يمني",
  logo: "💧",
  taxNumber: "123456789012",
  workingHours: "٧ صباحاً - ١٠ مساءً",
  owner: "أبو حسين",
  type: "جملة وتجزئة وتوزيع"
};

// ==================== التطبيق الرئيسي ====================
const App = () => {
  // --- State Management ---
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // البيانات المخزنة
  const [products, setProducts] = useState(() => storage.load('products', [
    { 
      id: 1, 
      name: "مياه صحية 1.5 لتر", 
      code: "W001",
      cold: 150, 
      warm: 130, 
      ice: 180, 
      stock_carton: 50, 
      unit_per_carton: 20, 
      stock_units: 1000, 
      min_limit: 5,
      cost: 80,
      category: "مياه معدنية",
      barcode: "628100000001"
    },
    { 
      id: 2, 
      name: "مياه نوفا 600 مل", 
      code: "W002",
      cold: 100, 
      warm: 85, 
      ice: 120, 
      stock_carton: 30, 
      unit_per_carton: 24, 
      stock_units: 720, 
      min_limit: 3,
      cost: 50,
      category: "مياه معبأة",
      barcode: "628100000002"
    },
    { 
      id: 3, 
      name: "مياه الهدى 330 مل", 
      code: "W003",
      cold: 70, 
      warm: 60, 
      ice: 90, 
      stock_carton: 20, 
      unit_per_carton: 30, 
      stock_units: 600, 
      min_limit: 2,
      cost: 35,
      category: "مياه صغيرة",
      barcode: "628100000003"
    }
  ]));

  const [customers, setCustomers] = useState(() => storage.load('customers', [
    { 
      id: "C101", 
      name: "أحمد علي محمد", 
      type: "موزع", 
      phone: "771234567", 
      address: "صنعاء - شارع الستين", 
      balance: -25000, 
      credit_limit: 50000,
      last_purchase: new Date().toISOString().split('T')[0],
      total_purchases: 150000,
      registration_date: "2023-06-10"
    },
    { 
      id: "C102", 
      name: "مطعم الوجبة السريعة", 
      type: "موزع", 
      phone: "777777777", 
      address: "صنعاء - حدة", 
      balance: -15000, 
      credit_limit: 100000,
      last_purchase: new Date().toISOString().split('T')[0],
      total_purchases: 450000,
      registration_date: "2023-01-15"
    },
    { 
      id: "C103", 
      name: "محمد عبدالله", 
      type: "زبون عادي", 
      phone: "772345678", 
      address: "صنعاء - التحرير", 
      balance: 0, 
      credit_limit: 0,
      last_purchase: new Date().toISOString().split('T')[0],
      total_purchases: 75000,
      registration_date: new Date().toISOString().split('T')[0]
    }
  ]));

  const [sales, setSales] = useState(() => storage.load('sales', []));
  const [expenses, setExpenses] = useState(() => storage.load('expenses', []));
  const [purchases, setPurchases] = useState(() => storage.load('purchases', []));
  const [suppliers, setSuppliers] = useState(() => storage.load('suppliers', [
    { 
      id: 1, 
      name: "مصنع مياه النقاء", 
      phone: "01123456", 
      balance: -15000,
      address: "صنعاء - المنطقة الصناعية",
      contact_person: "محمد أحمد",
      email: "info@alnqaa.com"
    },
    { 
      id: 2, 
      name: "شركة المياه الصحية", 
      phone: "01234567", 
      balance: -25000,
      address: "صنعاء - شارع صنعاء القديم",
      contact_person: "علي حسن",
      email: "sales@healthywater.com"
    }
  ]));

  const [employees, setEmployees] = useState(() => storage.load('employees', [
    { id: 1, name: "محمد أحمد", phone: "773456789", salary: 50000, balance: -15000 },
    { id: 2, name: "أحمد علي", phone: "774567890", salary: 45000, balance: -8000 }
  ]));

  // حالة نقطة البيع
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [transferId, setTransferId] = useState('');
  const [discount, setDiscount] = useState(0);
  const [cashReceived, setCashReceived] = useState(0);
  const [notes, setNotes] = useState('');
  
  // نماذج إضافة جديدة
  const [newProduct, setNewProduct] = useState({ 
    name: '', 
    code: '',
    cold: 0, 
    warm: 0, 
    ice: 0, 
    unit_per_carton: 24, 
    min_limit: 5,
    cost: 0,
    category: 'مياه معدنية',
    barcode: ''
  });
  
  const [newCustomer, setNewCustomer] = useState({ 
    name: '', 
    type: 'زبون عادي', 
    phone: '', 
    address: '',
    credit_limit: 0
  });
  
  const [newExpense, setNewExpense] = useState({ 
    type: 'مصاريف محل', 
    amount: 0, 
    employee_id: '', 
    notes: '',
    payment_method: 'cash'
  });
  
  const [newPurchase, setNewPurchase] = useState({ 
    productId: '', 
    cartonQty: 0, 
    unitQty: 0, 
    pricePerCarton: 0, 
    supplierId: '', 
    paymentMethod: 'cash', 
    notes: '',
    invoice_number: ''
  });

  const [reportPeriod, setReportPeriod] = useState({ 
    start: new Date().toISOString().split('T')[0], 
    end: new Date().toISOString().split('T')[0] 
  });

  const [isPrinting, setIsPrinting] = useState(false);
  const [showReceipt, setShowReceipt] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // --- حفظ البيانات تلقائياً ---
  useEffect(() => { storage.save('products', products); }, [products]);
  useEffect(() => { storage.save('customers', customers); }, [customers]);
  useEffect(() => { storage.save('sales', sales); }, [sales]);
  useEffect(() => { storage.save('expenses', expenses); }, [expenses]);
  useEffect(() => { storage.save('purchases', purchases); }, [purchases]);
  useEffect(() => { storage.save('suppliers', suppliers); }, [suppliers]);
  useEffect(() => { storage.save('employees', employees); }, [employees]);

  // --- حسابات السلة ---
  const cartTotal = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    return subtotal - discount;
  }, [cart, discount]);

  const cartChange = useMemo(() => {
    return cashReceived - cartTotal;
  }, [cashReceived, cartTotal]);

  // --- دوال الأعمال الأساسية ---
  const addToCart = (product, type = 'warm', unitType = 'unit') => {
    // التحقق من توفر المخزون
    if (product.stock_units <= 0) {
      alert('⚠️ هذا المنتج غير متوفر في المخزون!');
      return;
    }
    
    const price = product[type];
    const existingIndex = cart.findIndex(item => 
      item.id === product.id && item.type === type && item.unitType === unitType
    );
    
    if (existingIndex > -1) {
      const newCart = [...cart];
      newCart[existingIndex].quantity += 1;
      setCart(newCart);
    } else {
      setCart([...cart, { 
        id: product.id,
        name: product.name, 
        type, 
        unitType, 
        price, 
        quantity: 1,
        productCode: product.code
      }]);
    }
  };

  const updateCartQuantity = (index, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(index);
      return;
    }
    const newCart = [...cart];
    newCart[index].quantity = newQuantity;
    setCart(newCart);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const clearCart = () => {
    setCart([]);
    setDiscount(0);
    setCashReceived(0);
    setSelectedCustomer(null);
    setPaymentMethod('cash');
    setTransferId('');
    setNotes('');
  };

  // إتمام عملية البيع
  const finalizeSale = () => {
    if (cart.length === 0) {
      alert('السلة فارغة! أضف منتجات أولاً.');
      return;
    }

    // التحقق من توفر المخزون لجميع العناصر
    for (const item of cart) {
      const product = products.find(p => p.id === item.id);
      if (!product) {
        alert(`المنتج ${item.name} غير موجود!`);
        return;
      }
      
      const requiredUnits = item.unitType === 'carton' 
        ? item.quantity * product.unit_per_carton 
        : item.quantity;
      
      if (product.stock_units < requiredUnits) {
        alert(`⚠️ الكمية غير متوفرة للمنتج: ${product.name}\nالمتوفر: ${product.stock_units}\nالمطلوب: ${requiredUnits}`);
        return;
      }
    }

    if (paymentMethod === 'credit' && (!selectedCustomer || selectedCustomer.balance + cartTotal > selectedCustomer.credit_limit)) {
      alert('لا يمكن البيع آجل، تجاوز الحد الائتماني للعميل!');
      return;
    }

    if (paymentMethod === 'cash' && cashReceived < cartTotal) {
      alert('المبلغ المستلم أقل من إجمالي الفاتورة!');
      return;
    }

    const saleData = {
      id: Date.now(),
      invoice_number: `INV-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleString('ar-YE'),
      timestamp: new Date().toISOString(),
      items: [...cart],
      subtotal: cartTotal + discount,
      discount: discount || 0,
      total: cartTotal,
      customer: selectedCustomer ? selectedCustomer.name : 'زبون نقدي',
      customerId: selectedCustomer ? selectedCustomer.id : null,
      customerType: selectedCustomer ? selectedCustomer.type : 'نقدي',
      paymentMethod,
      transferId: paymentMethod === 'transfer' ? transferId : null,
      cashReceived: paymentMethod === 'cash' ? cashReceived : 0,
      change: paymentMethod === 'cash' ? cartChange : 0,
      seller: "النظام",
      status: 'مكتمل',
      notes: notes
    };

    // تحديث المخزون
    const updatedProducts = [...products];
    saleData.items.forEach(item => {
      const productIndex = updatedProducts.findIndex(p => p.id === item.id);
      if (productIndex !== -1) {
        const qty = item.unitType === 'carton' ? 
          item.quantity * updatedProducts[productIndex].unit_per_carton : 
          item.quantity;
        
        updatedProducts[productIndex].stock_units -= qty;
        updatedProducts[productIndex].stock_carton = 
          Math.floor(updatedProducts[productIndex].stock_units / 
          updatedProducts[productIndex].unit_per_carton);
      }
    });

    // تحديث العميل إذا كان هناك رصيد
    if (saleData.customerId && (saleData.paymentMethod === 'credit' || saleData.paymentMethod === 'transfer')) {
      const updatedCustomers = [...customers];
      const customerIndex = updatedCustomers.findIndex(c => c.id === saleData.customerId);
      if (customerIndex !== -1) {
        updatedCustomers[customerIndex].balance -= saleData.total;
        updatedCustomers[customerIndex].last_purchase = new Date().toISOString().split('T')[0];
        updatedCustomers[customerIndex].total_purchases += saleData.total;
        setCustomers(updatedCustomers);
      }
    }

    setProducts(updatedProducts);
    setSales(prev => [saleData, ...prev]);
    
    // طباعة الفاتورة
    printReceipt(saleData);
    
    // إعادة تعيين الحالة
    clearCart();
    
    alert('✅ تمت عملية البيع بنجاح وتمت طباعة الفاتورة.');
  };

  // إضافة منتج جديد
  const addProduct = () => {
    if (!newProduct.name || !newProduct.cold || !newProduct.warm || !newProduct.ice) {
      alert('يرجى ملء جميع الحقول المطلوبة');
      return;
    }
    
    // توليد رمز تلقائي إذا لم يتم إدخاله
    const productCode = newProduct.code || `W${String(products.length + 1).padStart(3, '0')}`;
    
    const product = {
      id: Date.now(),
      ...newProduct,
      code: productCode,
      stock_carton: 0,
      stock_units: 0,
      created_at: new Date().toISOString()
    };
    
    setProducts(prev => [...prev, product]);
    setNewProduct({ 
      name: '', 
      code: '',
      cold: 0, 
      warm: 0, 
      ice: 0, 
      unit_per_carton: 24, 
      min_limit: 5,
      cost: 0,
      category: 'مياه معدنية',
      barcode: ''
    });
    alert('✅ تم إضافة المنتج بنجاح!');
  };

  // إضافة عميل جديد
  const addCustomer = () => {
    if (!newCustomer.name || !newCustomer.phone) {
      alert('يرجى إدخال اسم العميل ورقم الهاتف');
      return;
    }
    
    // توليد رمز تلقائي
    const customerId = `C${Date.now().toString().slice(-6)}`;
    
    const customer = {
      id: customerId,
      ...newCustomer,
      balance: 0,
      last_purchase: new Date().toISOString().split('T')[0],
      total_purchases: 0,
      registration_date: new Date().toISOString().split('T')[0]
    };
    
    setCustomers(prev => [...prev, customer]);
    setNewCustomer({ 
      name: '', 
      type: 'زبون عادي', 
      phone: '', 
      address: '',
      credit_limit: 0
    });
    alert('✅ تم إضافة العميل بنجاح!');
  };

  // إضافة مصروف جديد
  const addExpense = () => {
    if (!newExpense.amount || newExpense.amount <= 0) {
      alert('يرجى إدخال مبلغ المصروف');
      return;
    }
    
    const expense = {
      id: Date.now(),
      ...newExpense,
      date: new Date().toLocaleString('ar-YE'),
      timestamp: new Date().toISOString()
    };
    
    // تحديث رصيد العامل إذا كان سلفة
    if (newExpense.type === 'سلف عمال' && newExpense.employee_id) {
      const updatedEmployees = [...employees];
      const employeeIndex = updatedEmployees.findIndex(e => e.id === parseInt(newExpense.employee_id));
      if (employeeIndex !== -1) {
        updatedEmployees[employeeIndex].balance -= newExpense.amount;
        setEmployees(updatedEmployees);
      }
    }
    
    setExpenses(prev => [expense, ...prev]);
    setNewExpense({ 
      type: 'مصاريف محل', 
      amount: 0, 
      employee_id: '', 
      notes: '',
      payment_method: 'cash'
    });
    alert('✅ تم إضافة المصروف بنجاح!');
  };

  // إضافة شراء جديد
  const addPurchase = () => {
    if (!newPurchase.productId || newPurchase.cartonQty <= 0) {
      alert('يرجى اختيار منتج وإدخال الكمية');
      return;
    }
    
    const product = products.find(p => p.id === parseInt(newPurchase.productId));
    if (!product) {
      alert('المنتج غير موجود!');
      return;
    }
    
    const totalCost = newPurchase.cartonQty * newPurchase.pricePerCarton;
    const purchase = {
      id: Date.now(),
      ...newPurchase,
      productId: parseInt(newPurchase.productId),
      productName: product.name,
      total: totalCost,
      date: new Date().toLocaleString('ar-YE'),
      timestamp: new Date().toISOString(),
      invoice_number: newPurchase.invoice_number || `PUR-${Date.now().toString().slice(-6)}`
    };
    
    // تحديث المخزون
    const updatedProducts = [...products];
    const productIndex = updatedProducts.findIndex(p => p.id === purchase.productId);
    
    if (productIndex !== -1) {
      const totalUnits = purchase.cartonQty * updatedProducts[productIndex].unit_per_carton + purchase.unitQty;
      updatedProducts[productIndex].stock_units += totalUnits;
      updatedProducts[productIndex].stock_carton = 
        Math.floor(updatedProducts[productIndex].stock_units / 
        updatedProducts[productIndex].unit_per_carton);
      
      setProducts(updatedProducts);
    }

    // تحديث رصيد المورد إذا كان الشراء آجل
    if (purchase.paymentMethod === 'credit' && purchase.supplierId) {
      const updatedSuppliers = [...suppliers];
      const supplierIndex = updatedSuppliers.findIndex(s => s.id === parseInt(purchase.supplierId));
      if (supplierIndex !== -1) {
        updatedSuppliers[supplierIndex].balance -= totalCost;
        setSuppliers(updatedSuppliers);
      }
    }

    setPurchases(prev => [purchase, ...prev]);
    setNewPurchase({ 
      productId: '', 
      cartonQty: 0, 
      unitQty: 0, 
      pricePerCarton: 0, 
      supplierId: '', 
      paymentMethod: 'cash', 
      notes: '',
      invoice_number: ''
    });
    alert('✅ تم إضافة الشراء بنجاح!');
  };

  // طباعة الفاتورة
  const printReceipt = (sale) => {
    setIsPrinting(true);
    const printWindow = window.open('', '_blank');
    
    const receiptContent = `
      <!DOCTYPE html>
      <html dir="rtl">
      <head>
        <title>فاتورة بيع - ${STORE_CONFIG.name}</title>
        <meta charset="UTF-8">
        <style>
          @media print {
            @page { margin: 0; size: 80mm auto; }
            body { margin: 0; padding: 10px; font-family: 'Arial', sans-serif; }
          }
          * { 
            margin: 0; 
            padding: 0; 
            box-sizing: border-box; 
            font-family: 'Arial', sans-serif;
          }
          body { 
            width: 80mm; 
            padding: 10px; 
            font-size: 12px;
            line-height: 1.4;
          }
          .receipt-header {
            text-align: center;
            margin-bottom: 15px;
            border-bottom: 2px dashed #000;
            padding-bottom: 10px;
          }
          .store-name {
            font-size: 18px;
            font-weight: bold;
            margin-bottom: 5px;
            color: #000;
          }
          .store-info {
            font-size: 10px;
            color: #666;
            margin-bottom: 3px;
          }
          .receipt-title {
            font-size: 16px;
            font-weight: bold;
            text-align: center;
            margin: 10px 0;
          }
          .receipt-info {
            display: flex;
            justify-content: space-between;
            margin: 8px 0;
            font-size: 11px;
          }
          .receipt-info .label {
            font-weight: bold;
            color: #333;
          }
          .items-table {
            width: 100%;
            border-collapse: collapse;
            margin: 15px 0;
            font-size: 11px;
          }
          .items-table th {
            border-bottom: 1px solid #000;
            padding: 5px 3px;
            text-align: right;
            font-weight: bold;
          }
          .items-table td {
            padding: 4px 3px;
            border-bottom: 1px dotted #ccc;
            text-align: right;
          }
          .total-section {
            border-top: 2px solid #000;
            margin-top: 10px;
            padding-top: 10px;
          }
          .total-row {
            display: flex;
            justify-content: space-between;
            margin: 5px 0;
            font-size: 12px;
          }
          .grand-total {
            font-size: 14px;
            font-weight: bold;
            color: #000;
            border-top: 1px solid #000;
            padding-top: 8px;
            margin-top: 8px;
          }
          .footer {
            text-align: center;
            margin-top: 20px;
            font-size: 10px;
            color: #666;
            border-top: 1px dashed #ccc;
            padding-top: 10px;
          }
          .thank-you {
            text-align: center;
            margin: 15px 0;
            font-weight: bold;
            font-size: 12px;
          }
          .barcode {
            text-align: center;
            margin: 10px 0;
            font-family: monospace;
            font-size: 24px;
            letter-spacing: 2px;
          }
          .no-print {
            display: none;
          }
        </style>
      </head>
      <body>
        <div class="receipt-header">
          <div class="store-name">${STORE_CONFIG.name}</div>
          <div class="store-info">${STORE_CONFIG.address}</div>
          <div class="store-info">📞 ${STORE_CONFIG.phone}</div>
          <div class="store-info">${STORE_CONFIG.type}</div>
        </div>
        
        <div class="receipt-title">فاتورة بيع</div>
        
        <div class="receipt-info">
          <div class="label">رقم الفاتورة:</div>
          <div>${sale.invoice_number}</div>
        </div>
        <div class="receipt-info">
          <div class="label">التاريخ:</div>
          <div>${sale.date}</div>
        </div>
        <div class="receipt-info">
          <div class="label">العميل:</div>
          <div>${sale.customer}</div>
        </div>
        <div class="receipt-info">
          <div class="label">طريقة الدفع:</div>
          <div>${sale.paymentMethod === 'cash' ? 'نقدي' : 
                sale.paymentMethod === 'transfer' ? 'تحويل' : 'آجل'}</div>
        </div>
        ${sale.transferId ? `
          <div class="receipt-info">
            <div class="label">رقم الحوالة:</div>
            <div>${sale.transferId}</div>
          </div>
        ` : ''}
        
        <table class="items-table">
          <thead>
            <tr>
              <th>المنتج</th>
              <th>الكمية</th>
              <th>السعر</th>
              <th>المجموع</th>
            </tr>
          </thead>
          <tbody>
            ${sale.items.map(item => `
              <tr>
                <td>${item.name} (${item.type === 'cold' ? 'بارد' : 
                  item.type === 'warm' ? 'دافئ' : 'ثلج'})</td>
                <td>${item.quantity}</td>
                <td>${item.price.toLocaleString()}</td>
                <td>${(item.price * item.quantity).toLocaleString()}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        
        <div class="total-section">
          <div class="total-row">
            <span>المجموع الفرعي:</span>
            <span>${sale.subtotal.toLocaleString()} ${STORE_CONFIG.currency}</span>
          </div>
          ${sale.discount > 0 ? `
            <div class="total-row">
              <span>الخصم:</span>
              <span>-${sale.discount.toLocaleString()} ${STORE_CONFIG.currency}</span>
            </div>
          ` : ''}
          <div class="total-row grand-total">
            <span>الإجمالي النهائي:</span>
            <span>${sale.total.toLocaleString()} ${STORE_CONFIG.currency}</span>
          </div>
          ${sale.paymentMethod === 'cash' ? `
            <div class="total-row">
              <span>المستلم:</span>
              <span>${sale.cashReceived.toLocaleString()} ${STORE_CONFIG.currency}</span>
            </div>
            <div class="total-row">
              <span>الباقي:</span>
              <span>${sale.change.toLocaleString()} ${STORE_CONFIG.currency}</span>
            </div>
          ` : ''}
        </div>
        
        ${sale.notes ? `
          <div class="receipt-info">
            <div class="label">ملاحظات:</div>
            <div>${sale.notes}</div>
          </div>
        ` : ''}
        
        <div class="barcode">
          *${sale.id}*
        </div>
        
        <div class="thank-you">
          شكراً لتعاملكم معنا 🎉
        </div>
        
        <div class="footer">
          <div>هذه الفاتورة صادرة من نظام إدارة محلات المياه</div>
          <div>للإستفسار: ${STORE_CONFIG.phone}</div>
          <div>${new Date().toLocaleDateString('ar-YE')}</div>
        </div>
        
        <div class="no-print" style="margin-top: 20px; text-align: center;">
          <button onclick="window.print()" style="padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer; margin: 5px;">
            🖨️ طباعة الفاتورة
          </button>
          <button onclick="window.close()" style="padding: 10px 20px; background: #dc3545; color: white; border: none; border-radius: 5px; cursor: pointer; margin: 5px;">
            ✕ إغلاق
          </button>
        </div>
        
        <script>
          setTimeout(() => {
            window.print();
          }, 500);
        </script>
      </body>
      </html>
    `;
    
    printWindow.document.write(receiptContent);
    printWindow.document.close();
    
    setTimeout(() => {
      setIsPrinting(false);
      setShowReceipt(sale);
    }, 1000);
  };

  // تصدير البيانات
  const exportData = () => {
    const data = storage.exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ثلاجة_أبو_حسين_نسخة_احتياطية_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    alert('✅ تم تصدير النسخة الاحتياطية بنجاح!');
  };

  // استيراد البيانات
  const importData = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    if (!confirm('⚠️ تحذير: استيراد البيانات سيستبدل جميع البيانات الحالية. هل تريد المتابعة؟')) {
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const success = storage.importData(e.target.result);
      if (success) {
        alert('✅ تم استعادة البيانات بنجاح! سيتم إعادة تحميل الصفحة.');
        window.location.reload();
      } else {
        alert('❌ خطأ في استعادة البيانات! تأكد من صحة الملف.');
      }
    };
    reader.readAsText(file);
  };

  // مسح جميع البيانات
  const clearAllData = () => {
    if (confirm('⚠️ تحذير: هذا الإجراء سيمسح جميع البيانات نهائياً ولا يمكن التراجع عنه. هل أنت متأكد؟')) {
      storage.clearAll();
      alert('✅ تم مسح جميع البيانات. سيتم إعادة تحميل الصفحة.');
      window.location.reload();
    }
  };

  // --- دوال التقارير والإحصائيات ---
  const getDailySales = () => {
    const today = new Date().toISOString().split('T')[0];
    return sales.filter(s => s.timestamp.includes(today));
  };

  const getTopProducts = (limit = 5) => {
    const productSales = {};
    sales.forEach(sale => {
      sale.items.forEach(item => {
        if (!productSales[item.id]) {
          const product = products.find(p => p.id === item.id);
          if (product) {
            productSales[item.id] = {
              ...product,
              totalSold: 0,
              revenue: 0
            };
          }
        }
        if (productSales[item.id]) {
          productSales[item.id].totalSold += item.quantity;
          productSales[item.id].revenue += item.price * item.quantity;
        }
      });
    });
    
    return Object.values(productSales)
      .sort((a, b) => b.totalSold - a.totalSold)
      .slice(0, limit);
  };

  const getProfitLoss = () => {
    const start = new Date(reportPeriod.start);
    const end = new Date(reportPeriod.end);
    end.setHours(23, 59, 59, 999);
    
    const filteredSales = sales.filter(s => {
      const saleDate = new Date(s.timestamp);
      return saleDate >= start && saleDate <= end;
    });
    
    const filteredExpenses = expenses.filter(e => {
      const expenseDate = new Date(e.timestamp || e.date);
      return expenseDate >= start && expenseDate <= end;
    });
    
    const filteredPurchases = purchases.filter(p => {
      const purchaseDate = new Date(p.timestamp || p.date);
      return purchaseDate >= start && purchaseDate <= end;
    });
    
    const totalRevenue = filteredSales.reduce((sum, sale) => sum + sale.total, 0);
    const totalExpenses = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const totalPurchases = filteredPurchases.reduce((sum, pur) => sum + pur.total, 0);
    
    // حساب تكلفة البضاعة المباعة
    let costOfGoods = 0;
    filteredSales.forEach(sale => {
      sale.items.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (product) {
          costOfGoods += (product.cost || 0) * item.quantity;
        }
      });
    });
    
    return {
      revenue: totalRevenue,
      expenses: totalExpenses,
      purchases: totalPurchases,
      costOfGoods: costOfGoods,
      grossProfit: totalRevenue - costOfGoods,
      netProfit: totalRevenue - (totalExpenses + costOfGoods),
      period: { start: reportPeriod.start, end: reportPeriod.end }
    };
  };

  const getCustomerBalances = () => {
    return customers
      .filter(c => c.balance < 0)
      .sort((a, b) => a.balance - b.balance);
  };

  const getStockAlerts = () => {
    return products.filter(p => p.stock_carton < p.min_limit);
  };

  const getMonthlyStats = () => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    const monthlySales = sales.filter(s => {
      const saleDate = new Date(s.timestamp);
      return saleDate.getMonth() === currentMonth && saleDate.getFullYear() === currentYear;
    });
    
    const monthlyExpenses = expenses.filter(e => {
      const expenseDate = new Date(e.timestamp || e.date);
      return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
    });
    
    return {
      salesCount: monthlySales.length,
      salesTotal: monthlySales.reduce((sum, s) => sum + s.total, 0),
      expensesTotal: monthlyExpenses.reduce((sum, e) => sum + e.amount, 0),
      topCustomer: customers.sort((a, b) => b.total_purchases - a.total_purchases)[0]
    };
  };

  // --- مكونات الواجهة ---
  const SidebarItem = ({ id, icon: Icon, label, badge }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
        activeTab === id ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-600 hover:bg-blue-50'
      }`}
    >
      <div className="flex items-center gap-3">
        <Icon size={20} />
        <span className="font-bold">{label}</span>
      </div>
      {badge && (
        <span className={`text-xs px-2 py-1 rounded-full ${
          activeTab === id ? 'bg-white text-blue-600' : 'bg-blue-100 text-blue-700'
        }`}>
          {badge}
        </span>
      )}
    </button>
  );

  // --- الحصول على البيانات الحية ---
  const dailySales = getDailySales();
  const topProducts = getTopProducts();
  const profitLoss = getProfitLoss();
  const customerBalances = getCustomerBalances();
  const stockAlerts = getStockAlerts();
  const monthlyStats = getMonthlyStats();
  const lowStockCount = stockAlerts.length;
  const overdueCustomers = customerBalances.length;

  // تصفية المنتجات للبحث
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // تصفية العملاء للبحث
  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery) ||
    c.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // --- الواجهة الرئيسية ---
  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 to-blue-50 font-sans text-right" dir="rtl">
      {/* الشريط الجانبي */}
      <aside className="w-64 bg-white border-l shadow-xl flex flex-col">
        <div className="p-6 border-b">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-2xl shadow-lg">
              {STORE_CONFIG.logo}
            </div>
            <div>
              <h1 className="font-black text-blue-900 text-lg leading-tight">{STORE_CONFIG.name}</h1>
              <p className="text-xs text-slate-500">جملة تجزئة توزيع</p>
            </div>
          </div>
          
          <div className="space-y-1">
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <MapPin size={12} /> {STORE_CONFIG.address}
            </p>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <Phone size={12} /> {STORE_CONFIG.phone}
            </p>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <UserCircle size={12} /> {STORE_CONFIG.owner}
            </p>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <SidebarItem id="dashboard" icon={LayoutDashboard} label="لوحة التحكم" />
          <SidebarItem 
            id="pos" 
            icon={ShoppingCart} 
            label="نقطة البيع" 
            badge={cart.length > 0 ? cart.length : null} 
          />
          <SidebarItem 
            id="products" 
            icon={Package} 
            label="المخزون" 
            badge={lowStockCount > 0 ? lowStockCount : null} 
          />
          <SidebarItem 
            id="clients" 
            icon={Users} 
            label="العملاء" 
            badge={overdueCustomers > 0 ? overdueCustomers : null} 
          />
          <SidebarItem id="purchases" icon={Truck} label="المشتريات" />
          <SidebarItem id="expenses" icon={Wallet} label="المصروفات" />
          <SidebarItem id="reports" icon={BarChart} label="التقارير" />
          <SidebarItem id="settings" icon={Settings} label="الإعدادات" />
        </nav>

        <div className="p-4 border-t bg-slate-50">
          <div className="text-xs text-slate-500 mb-2">نسخة احتياطية</div>
          <button
            onClick={exportData}
            className="w-full flex items-center justify-center gap-2 p-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg mb-2 hover:from-green-600 hover:to-emerald-700 transition-all shadow-md"
          >
            <Download size={16} /> تصدير البيانات
          </button>
          <label className="w-full flex items-center justify-center gap-2 p-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg cursor-pointer hover:from-blue-600 hover:to-cyan-700 transition-all shadow-md">
            <Upload size={16} /> استيراد بيانات
            <input type="file" accept=".json" onChange={importData} className="hidden" />
          </label>
        </div>
      </aside>

      {/* المحتوى الرئيسي */}
      <main className="flex-1 overflow-auto p-6">
        {/* رأس الصفحة */}
        <header className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                {activeTab === 'dashboard' && 'لوحة التحكم'}
                {activeTab === 'pos' && 'نقطة البيع'}
                {activeTab === 'products' && 'إدارة المخزون'}
                {activeTab === 'clients' && 'إدارة العملاء'}
                {activeTab === 'purchases' && 'المشتريات'}
                {activeTab === 'expenses' && 'المصروفات'}
                {activeTab === 'reports' && 'التقارير والإحصائيات'}
                {activeTab === 'settings' && 'إعدادات النظام'}
              </h2>
              <p className="text-slate-500 mt-1">
                {new Date().toLocaleDateString('ar-YE', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-r from-green-50 to-emerald-100 px-4 py-2 rounded-lg border border-green-200 flex items-center gap-2 shadow-sm">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-sm font-medium text-green-800">متصل - يعمل بدون إنترنت</span>
              </div>
              <div className="bg-gradient-to-r from-blue-50 to-cyan-100 px-4 py-2 rounded-lg border border-blue-200">
                <span className="text-sm font-bold text-blue-800">
                  العملة: {STORE_CONFIG.currency}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* المحتوى الديناميكي */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* بطاقات الإحصائيات السريعة */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  label: 'مبيعات اليوم', 
                  value: dailySales.reduce((sum, s) => sum + s.total, 0).toLocaleString(), 
                  trend: dailySales.length > 0 ? '+12%' : '0%', 
                  color: 'from-blue-500 to-cyan-500', 
                  icon: TrendingUp,
                  suffix: ` ${STORE_CONFIG.currency}`
                },
                { 
                  label: 'عدد الفواتير', 
                  value: dailySales.length, 
                  trend: dailySales.length > 0 ? '+5%' : '0%', 
                  color: 'from-emerald-500 to-green-500', 
                  icon: FileText,
                  suffix: ' فاتورة'
                },
                { 
                  label: 'المخزون المنخفض', 
                  value: lowStockCount, 
                  trend: lowStockCount > 0 ? '⚠️ تنبيه' : '✅ جيد', 
                  color: lowStockCount > 0 ? 'from-amber-500 to-orange-500' : 'from-green-500 to-emerald-500', 
                  icon: lowStockCount > 0 ? AlertTriangle : CheckCircle,
                  suffix: ' منتج'
                },
                { 
                  label: 'المديونيات', 
                  value: customerBalances.reduce((sum, c) => sum + Math.abs(c.balance), 0).toLocaleString(), 
                  trend: overdueCustomers > 0 ? '📞 متابعة' : '✅ جميعهم', 
                  color: 'from-purple-500 to-pink-500', 
                  icon: overdueCustomers > 0 ? AlertTriangle : CheckCircle,
                  suffix: ` ${STORE_CONFIG.currency}`
                },
              ].map((stat, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-lg p-6 relative overflow-hidden group hover:scale-[1.02] transition-transform">
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-10`}></div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-slate-500 font-bold text-sm mb-1">{stat.label}</p>
                        <h4 className="text-2xl font-black text-slate-800">
                          {stat.value}{stat.suffix}
                        </h4>
                      </div>
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} bg-opacity-20`}>
                        <stat.icon className="text-white" size={24} />
                      </div>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                      stat.trend.includes('تنبيه') ? 'bg-amber-100 text-amber-700' :
                      stat.trend.includes('جيد') ? 'bg-green-100 text-green-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {stat.trend}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* المبيعات والمخزون */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* نشاط المبيعات الأخير */}
              <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-lg">نشاط المبيعات الأخير</h3>
                  <button 
                    className="text-blue-600 text-sm font-bold flex items-center gap-1"
                    onClick={() => setActiveTab('reports')}
                  >
                    <Eye size={14} /> عرض الكل
                  </button>
                </div>
                <div className="space-y-4">
                  {sales.slice(0, 5).map(sale => (
                    <div key={sale.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-white rounded-xl border border-slate-200 hover:border-blue-200 hover:shadow-md transition-all">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                          sale.paymentMethod === 'cash' ? 'bg-green-100 text-green-600' :
                          sale.paymentMethod === 'transfer' ? 'bg-blue-100 text-blue-600' :
                          'bg-purple-100 text-purple-600'
                        }`}>
                          {sale.paymentMethod === 'cash' ? '💰' : 
                           sale.paymentMethod === 'transfer' ? '🏦' : '📝'}
                        </div>
                        <div>
                          <p className="font-bold text-sm">{sale.customer}</p>
                          <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                            <span className="flex items-center gap-1">
                              <Calendar size={10} /> {sale.date.split(' ')[0]}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock size={10} /> {sale.date.split(' ')[1]}
                            </span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                              sale.paymentMethod === 'cash' ? 'bg-green-100 text-green-700' :
                              sale.paymentMethod === 'transfer' ? 'bg-blue-100 text-blue-700' :
                              'bg-purple-100 text-purple-700'
                            }`}>
                              {sale.paymentMethod === 'cash' ? 'نقدي' : 
                               sale.paymentMethod === 'transfer' ? 'تحويل' : 'آجل'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-left">
                        <p className="font-black text-lg text-blue-900">
                          {sale.total.toLocaleString()} {STORE_CONFIG.currency}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {sale.items?.length || 0} أصناف
                        </p>
                      </div>
                    </div>
                  ))}
                  {sales.length === 0 && (
                    <div className="text-center py-12 text-slate-400">
                      <ShoppingCart size={48} className="mx-auto mb-4 opacity-50" />
                      <p>لا يوجد عمليات مسجلة</p>
                      <p className="text-sm mt-2">ابدأ ببيع منتجات من خلال نقطة البيع</p>
                    </div>
                  )}
                </div>
              </div>

              {/* إحصائيات سريعة */}
              <div className="space-y-6">
                {/* نواقص المخزون */}
                <div className="bg-white rounded-2xl shadow-lg p-6 border-r-4 border-amber-400">
                  <h3 className="font-bold text-amber-600 mb-4 flex items-center gap-2">
                    <AlertTriangle size={18} /> نواقص المخزون
                  </h3>
                  <div className="space-y-4">
                    {stockAlerts.map(product => (
                      <div key={product.id} className="flex justify-between items-center p-3 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-amber-100">
                        <div>
                          <span className="font-medium text-sm">{product.name}</span>
                          <div className="text-xs text-amber-600 mt-1">
                            الحد الأدنى: {product.min_limit} كرتون
                          </div>
                        </div>
                        <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-bold text-sm">
                          {product.stock_carton} كرتون
                        </span>
                      </div>
                    ))}
                    {stockAlerts.length === 0 && (
                      <div className="text-center text-green-500 text-sm py-4">
                        ✅ كل المنتجات متوفرة
                      </div>
                    )}
                  </div>
                </div>

                {/* إجمالي المخزون */}
                <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white p-6 rounded-2xl shadow-xl relative overflow-hidden">
                  <div className="relative z-10">
                    <h3 className="font-bold mb-2">إجمالي المخزون</h3>
                    <p className="text-blue-200 text-xs mb-4">القيمة التقديرية للبضاعة</p>
                    <h2 className="text-3xl font-black">
                      {products.reduce((sum, p) => {
                        const avgPrice = (p.cold + p.warm + p.ice) / 3;
                        return sum + (p.stock_units * avgPrice);
                      }, 0).toLocaleString()} 
                      <span className="text-sm font-normal text-blue-300"> {STORE_CONFIG.currency}</span>
                    </h2>
                  </div>
                  <div className="absolute -bottom-6 -left-6 opacity-10">
                    <Package2 size={120} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pos' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[calc(100vh-200px)]">
            {/* شبكة المنتجات */}
            <div className="lg:col-span-8 space-y-6">
              {/* شريط البحث */}
              <div className="bg-white rounded-2xl shadow-lg p-4">
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="🔍 ابحث عن منتج بالاسم أو الرمز أو الفئة..." 
                    className="w-full pr-10 pl-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              {/* المنتجات */}
              <div className="bg-white rounded-2xl shadow-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map(product => (
                      <div key={product.id} className="bg-gradient-to-br from-white to-slate-50 p-4 rounded-2xl border border-slate-200 hover:shadow-xl transition-all group hover:border-blue-300">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="font-bold text-slate-800 text-sm">{product.name}</h3>
                          <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                            {product.code}
                          </span>
                        </div>
                        
                        {/* أزرار الأسعار */}
                        <div className="grid grid-cols-3 gap-2 mb-4">
                          <button 
                            onClick={() => addToCart(product, 'cold')}
                            disabled={product.stock_units <= 0}
                            className={`flex flex-col items-center p-2 rounded-lg transition-all duration-300 shadow-sm ${
                              product.stock_units <= 0 
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                                : 'bg-gradient-to-b from-blue-50 to-blue-100 text-blue-600 hover:from-blue-500 hover:to-blue-600 hover:text-white'
                            }`}
                          >
                            <span className="text-[10px] font-bold">بارد</span>
                            <span className="font-bold">{product.cold.toLocaleString()}</span>
                          </button>
                          <button 
                            onClick={() => addToCart(product, 'warm')}
                            disabled={product.stock_units <= 0}
                            className={`flex flex-col items-center p-2 rounded-lg transition-all duration-300 shadow-sm ${
                              product.stock_units <= 0 
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                                : 'bg-gradient-to-b from-amber-50 to-amber-100 text-amber-600 hover:from-amber-500 hover:to-amber-600 hover:text-white'
                            }`}
                          >
                            <span className="text-[10px] font-bold">دافي</span>
                            <span className="font-bold">{product.warm.toLocaleString()}</span>
                          </button>
                          <button 
                            onClick={() => addToCart(product, 'ice')}
                            disabled={product.stock_units <= 0}
                            className={`flex flex-col items-center p-2 rounded-lg transition-all duration-300 shadow-sm ${
                              product.stock_units <= 0 
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                                : 'bg-gradient-to-b from-cyan-50 to-cyan-100 text-cyan-600 hover:from-cyan-500 hover:to-cyan-600 hover:text-white'
                            }`}
                          >
                            <span className="text-[10px] font-bold">ثلج</span>
                            <span className="font-bold">{product.ice.toLocaleString()}</span>
                          </button>
                        </div>
                        
                        {/* معلومات المخزون */}
                        <div className="flex justify-between items-center text-xs text-slate-500">
                          <div className="flex items-center gap-1">
                            <Package size={10} />
                            <span>المخزون: {product.stock_units.toLocaleString()} حبة</span>
                          </div>
                          <span className="bg-slate-100 px-2 py-0.5 rounded italic">
                            ({product.stock_carton.toLocaleString()} كرتون)
                          </span>
                        </div>
                        
                        {product.stock_carton < product.min_limit && (
                          <div className="mt-2 text-xs text-red-500 font-bold animate-pulse flex items-center gap-1">
                            <AlertTriangle size={10} /> ⚠️ قرب النفاد
                          </div>
                        )}
                        {product.stock_units <= 0 && (
                          <div className="mt-2 text-xs text-red-500 font-bold flex items-center gap-1">
                            <XCircle size={10} /> ❌ غير متوفر
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="col-span-3 text-center py-12 text-slate-400">
                      <Package size={48} className="mx-auto mb-4 opacity-50" />
                      <p>لا توجد منتجات تطابق البحث</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* قسم السلة */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-2xl shadow-xl flex flex-col h-full">
                {/* رأس السلة */}
                <div className="p-6 border-b bg-gradient-to-r from-blue-50 to-cyan-50 rounded-t-2xl">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      <ShoppingCart size={20} /> السلة
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-blue-600 text-white px-3 py-1 rounded-full font-bold">
                        {cart.length} أصناف
                      </span>
                      {cart.length > 0 && (
                        <button 
                          onClick={clearCart}
                          className="text-xs text-red-500 hover:text-red-700"
                          title="تفريغ السلة"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* محتويات السلة */}
                <div className="flex-1 overflow-auto p-4 space-y-3 max-h-[400px]">
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4 opacity-50 py-12">
                      <ShoppingCart size={64} />
                      <p className="text-lg">السلة فارغة</p>
                      <p className="text-sm">أضف منتجات من القائمة</p>
                    </div>
                  ) : (
                    cart.map((item, index) => (
                      <div key={index} className="flex justify-between items-center bg-gradient-to-r from-slate-50 to-white p-4 rounded-xl border border-slate-200 hover:border-blue-300 transition-all">
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <h4 className="font-bold text-sm">{item.name}</h4>
                            <span className="text-xs bg-blue-100 text-blue-700 px-1.5 rounded">
                              {item.productCode}
                            </span>
                          </div>
                          <div className="flex gap-2 text-[10px] text-slate-500 mt-2">
                            <span className={`px-2 py-0.5 rounded-full ${
                              item.type === 'cold' ? 'bg-blue-100 text-blue-700' :
                              item.type === 'warm' ? 'bg-amber-100 text-amber-700' :
                              'bg-cyan-100 text-cyan-700'
                            }`}>
                              {item.type === 'cold' ? '❄️ بارد' : 
                               item.type === 'warm' ? '☀️ دافئ' : '🧊 ثلج'}
                            </span>
                            <span>السعر: {item.price.toLocaleString()} {STORE_CONFIG.currency}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2 bg-white border rounded-lg">
                            <button 
                              onClick={() => updateCartQuantity(index, item.quantity - 1)}
                              className="px-2 py-1 text-slate-500 hover:text-red-500"
                            >
                              <Minus size={14} />
                            </button>
                            <input 
                              type="number" 
                              value={item.quantity}
                              onChange={(e) => updateCartQuantity(index, parseInt(e.target.value) || 1)}
                              className="w-12 text-center border-0 focus:ring-0 font-bold text-slate-700"
                              min="1"
                            />
                            <button 
                              onClick={() => updateCartQuantity(index, item.quantity + 1)}
                              className="px-2 py-1 text-slate-500 hover:text-green-500"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <button 
                            onClick={() => removeFromCart(index)}
                            className="text-red-400 hover:text-red-600 p-1"
                            title="حذف من السلة"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* قسم الدفع */}
                <div className="p-6 border-t bg-gradient-to-r from-slate-50 to-white space-y-6">
                  {/* اختيار العميل */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-600 flex items-center gap-2">
                      <UserCircle size={16} /> العميل
                    </label>
                    <select 
                      className="w-full p-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      value={selectedCustomer?.id || ''}
                      onChange={(e) => {
                        const customer = customers.find(c => c.id === e.target.value);
                        setSelectedCustomer(customer);
                        if (customer?.type === 'موزع') {
                          setPaymentMethod('credit');
                        }
                      }}
                    >
                      <option value="">👤 زبون نقدي</option>
                      <optgroup label="🔵 زبون عادي">
                        {customers.filter(c => c.type === 'زبون عادي').map(c => (
                          <option key={c.id} value={c.id}>
                            {c.name} ({c.phone})
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="🟣 موزع">
                        {customers.filter(c => c.type === 'موزع').map(c => (
                          <option key={c.id} value={c.id}>
                            {c.name} - رصيد: {c.balance.toLocaleString()} {STORE_CONFIG.currency}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>

                  {/* طرق الدفع */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-600 flex items-center gap-2">
                      <CreditCard size={16} /> طريقة الدفع
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'cash', label: '💰 نقدي', icon: '💵' },
                        { id: 'transfer', label: '🏦 تحويل', icon: '📱' },
                        { id: 'credit', label: '📝 آجل', icon: '⏳' }
                      ].map(m => (
                        <button 
                          key={m.id}
                          onClick={() => setPaymentMethod(m.id)}
                          className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                            paymentMethod === m.id 
                              ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-md' 
                              : 'border-slate-200 bg-white text-slate-500 hover:border-blue-300'
                          }`}
                          disabled={m.id === 'credit' && (!selectedCustomer || selectedCustomer.type !== 'موزع')}
                        >
                          <span className="text-lg mb-1">{m.icon}</span>
                          <span className="text-[10px] font-bold">{m.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* تفاصيل الدفع */}
                  {paymentMethod === 'transfer' && (
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-600">رقم الحوالة</label>
                      <input 
                        type="text" 
                        placeholder="أدخل رقم الحوالة..." 
                        className="w-full p-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                        value={transferId}
                        onChange={(e) => setTransferId(e.target.value)}
                      />
                    </div>
                  )}

                  {paymentMethod === 'cash' && (
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-600">المبلغ المستلم</label>
                      <input 
                        type="number" 
                        className="w-full p-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-left"
                        value={cashReceived}
                        onChange={(e) => setCashReceived(Math.max(0, Number(e.target.value)))}
                        placeholder="0"
                      />
                      {cashReceived > 0 && cartTotal > 0 && (
                        <div className={`text-sm font-bold p-2 rounded-lg ${
                          cashReceived >= cartTotal 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {cashReceived >= cartTotal 
                            ? `✅ الباقي: ${(cashReceived - cartTotal).toLocaleString()} ${STORE_CONFIG.currency}`
                            : `❌ المبلغ غير كافي، ينقص: ${(cartTotal - cashReceived).toLocaleString()} ${STORE_CONFIG.currency}`
                          }
                        </div>
                      )}
                    </div>
                  )}

                  {paymentMethod === 'credit' && selectedCustomer && (
                    <div className="space-y-2">
                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-3 rounded-xl border border-purple-200">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-purple-700 font-bold">الحد الائتماني:</span>
                          <span>{selectedCustomer.credit_limit.toLocaleString()} {STORE_CONFIG.currency}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm mt-1">
                          <span className="text-purple-700 font-bold">الرصيد الحالي:</span>
                          <span className={selectedCustomer.balance < 0 ? 'text-red-600' : 'text-green-600'}>
                            {selectedCustomer.balance.toLocaleString()} {STORE_CONFIG.currency}
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-sm mt-1">
                          <span className="text-purple-700 font-bold">المتبقي:</span>
                          <span className={selectedCustomer.credit_limit + selectedCustomer.balance - cartTotal < 0 ? 'text-red-600' : 'text-green-600'}>
                            {(selectedCustomer.credit_limit + selectedCustomer.balance - cartTotal).toLocaleString()} {STORE_CONFIG.currency}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* الخصم */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-bold text-slate-600">الخصم</label>
                      <span className="text-xs text-slate-500">اختياري</span>
                    </div>
                    <input 
                      type="number" 
                      className="w-full p-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-left"
                      value={discount}
                      onChange={(e) => setDiscount(Math.max(0, Number(e.target.value)))}
                      placeholder="0"
                    />
                  </div>

                  {/* ملاحظات */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-600">ملاحظات</label>
                    <textarea 
                      className="w-full p-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="أضف ملاحظات للفاتورة..."
                      rows="2"
                    />
                  </div>

                  {/* الإجماليات */}
                  <div className="border-t pt-6 space-y-4">
                    <div className="flex justify-between text-slate-600 text-sm">
                      <span>المجموع الفرعي</span>
                      <span>{(cartTotal + discount).toLocaleString()} {STORE_CONFIG.currency}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-red-600 text-sm">
                        <span>الخصم</span>
                        <span>-{discount.toLocaleString()} {STORE_CONFIG.currency}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-xl font-black text-blue-900 pt-4 border-t">
                      <span>الإجمالي النهائي</span>
                      <span>{cartTotal.toLocaleString()} {STORE_CONFIG.currency}</span>
                    </div>
                  </div>

                  {/* زر التأكيد */}
                  <button 
                    onClick={finalizeSale}
                    disabled={cart.length === 0 || (paymentMethod === 'cash' && cashReceived < cartTotal) || isPrinting}
                    className={`w-full py-4 rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-3 ${
                      cart.length === 0 || (paymentMethod === 'cash' && cashReceived < cartTotal) || isPrinting
                        ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-blue-200'
                    }`}
                  >
                    {isPrinting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        جاري الطباعة...
                      </>
                    ) : (
                      <>
                        <Printer size={20} />
                        تأكيد وطباعة الفاتورة
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-6">
            {/* إضافة منتج جديد */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                <Plus size={20} /> إضافة منتج جديد
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">اسم المنتج *</label>
                  <input 
                    type="text" 
                    className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                    placeholder="مثال: مياه صحية 1.5 لتر"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">الرمز</label>
                  <input 
                    type="text" 
                    className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                    value={newProduct.code}
                    onChange={(e) => setNewProduct({...newProduct, code: e.target.value})}
                    placeholder="W001 (سيتم توليده تلقائياً إذا ترك فارغاً)"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">الفئة</label>
                  <select 
                    className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                  >
                    <option value="مياه معدنية">مياه معدنية</option>
                    <option value="مياه معبأة">مياه معبأة</option>
                    <option value="مياه صغيرة">مياه صغيرة</option>
                    <option value="مياه كبيرة">مياه كبيرة</option>
                    <option value="مياه غازية">مياه غازية</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">حد التنبيه (كرتون)</label>
                  <input 
                    type="number" 
                    className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                    value={newProduct.min_limit}
                    onChange={(e) => setNewProduct({...newProduct, min_limit: parseInt(e.target.value) || 5})}
                    min="1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">سعر البارد *</label>
                  <input 
                    type="number" 
                    className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                    value={newProduct.cold}
                    onChange={(e) => setNewProduct({...newProduct, cold: parseFloat(e.target.value) || 0})}
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">سعر الدافي *</label>
                  <input 
                    type="number" 
                    className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                    value={newProduct.warm}
                    onChange={(e) => setNewProduct({...newProduct, warm: parseFloat(e.target.value) || 0})}
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">سعر الثلج *</label>
                  <input 
                    type="number" 
                    className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                    value={newProduct.ice}
                    onChange={(e) => setNewProduct({...newProduct, ice: parseFloat(e.target.value) || 0})}
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">الحبات في الكرتون</label>
                  <input 
                    type="number" 
                    className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                    value={newProduct.unit_per_carton}
                    onChange={(e) => setNewProduct({...newProduct, unit_per_carton: parseInt(e.target.value) || 24})}
                    min="1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">التكلفة (شراء)</label>
                  <input 
                    type="number" 
                    className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                    value={newProduct.cost}
                    onChange={(e) => setNewProduct({...newProduct, cost: parseFloat(e.target.value) || 0})}
                    placeholder="تكلفة الشراء"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">الباركود</label>
                  <input 
                    type="text" 
                    className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                    value={newProduct.barcode}
                    onChange={(e) => setNewProduct({...newProduct, barcode: e.target.value})}
                    placeholder="اختياري"
                  />
                </div>
              </div>

              <button 
                onClick={addProduct}
                className="mt-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg flex items-center gap-2 mx-auto"
              >
                <Plus size={18} /> إضافة المنتج
              </button>
            </div>

            {/* قائمة المنتجات */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="p-6 border-b bg-gradient-to-r from-slate-50 to-white flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-lg">قائمة المنتجات</h3>
                  <p className="text-sm text-slate-500">إجمالي المنتجات: {products.length}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                      type="text" 
                      placeholder="بحث في المنتجات..." 
                      className="pr-10 pl-4 py-2 rounded-lg border text-sm w-64"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <button className="flex items-center gap-2 text-blue-600 text-sm font-bold">
                    <Filter size={16} /> تصفية
                  </button>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-right">
                  <thead className="bg-gradient-to-r from-slate-100 to-slate-50 text-slate-600 text-sm">
                    <tr>
                      <th className="p-4 font-bold">المنتج</th>
                      <th className="p-4 font-bold text-center">الأسعار</th>
                      <th className="p-4 font-bold text-center">المخزون</th>
                      <th className="p-4 font-bold text-center">التكلفة</th>
                      <th className="p-4 font-bold text-center">الحالة</th>
                      <th className="p-4 font-bold">القيمة</th>
                      <th className="p-4 font-bold">إجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {products.filter(p => 
                      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      p.category.toLowerCase().includes(searchQuery.toLowerCase())
                    ).map(p => {
                      const productValue = (p.stock_units * ((p.cold + p.warm + p.ice) / 3));
                      const costValue = (p.stock_units * p.cost);
                      const profitMargin = p.cost > 0 ? ((((p.cold + p.warm + p.ice) / 3) - p.cost) / p.cost * 100) : 0;
                      
                      return (
                        <tr key={p.id} className="hover:bg-slate-50 transition-colors group">
                          <td className="p-4">
                            <div className="font-bold text-slate-800">{p.name}</div>
                            <div className="text-xs text-slate-500 mt-1">
                              <div className="flex items-center gap-2">
                                <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded">الرمز: {p.code}</span>
                                <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{p.category}</span>
                              </div>
                              {p.barcode && (
                                <div className="mt-2 font-mono text-xs bg-gray-100 p-1 rounded inline-block">
                                  📊 {p.barcode}
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="space-y-1">
                              <div className="flex items-center justify-center gap-2">
                                <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">❄️ {p.cold.toLocaleString()}</span>
                                <span className="text-xs bg-amber-50 text-amber-700 px-2 py-1 rounded">☀️ {p.warm.toLocaleString()}</span>
                                <span className="text-xs bg-cyan-50 text-cyan-700 px-2 py-1 rounded">🧊 {p.ice.toLocaleString()}</span>
                              </div>
                              <div className="text-xs text-slate-500 text-center">
                                متوسط: {((p.cold + p.warm + p.ice) / 3).toLocaleString()} {STORE_CONFIG.currency}
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-center">
                            <div className="font-bold text-blue-700">{p.stock_units.toLocaleString()} حبة</div>
                            <div className="text-xs text-slate-500">
                              {p.stock_carton.toLocaleString()} كرتون
                            </div>
                          </td>
                          <td className="p-4 text-center">
                            <div className="font-bold text-slate-700">{p.cost.toLocaleString()} {STORE_CONFIG.currency}</div>
                            <div className={`text-xs ${profitMargin > 0 ? 'text-green-600' : 'text-red-600'}`}>
                              هامش: {profitMargin.toFixed(1)}%
                            </div>
                          </td>
                          <td className="p-4">
                            {p.stock_carton < p.min_limit ? 
                              <span className="flex items-center gap-1 text-red-500 text-xs font-bold animate-pulse">
                                <AlertTriangle size={14} /> قرب النفاد
                              </span> : 
                              p.stock_units === 0 ?
                              <span className="flex items-center gap-1 text-red-500 text-xs font-bold">
                                <XCircle size={14} /> غير متوفر
                              </span> :
                              <span className="text-green-500 text-xs font-bold flex items-center gap-1">
                                <CheckCircle size={14} /> متوفر
                              </span>
                            }
                          </td>
                          <td className="p-4">
                            <div className="font-bold text-green-600">{productValue.toLocaleString()} {STORE_CONFIG.currency}</div>
                            <div className="text-xs text-slate-500">التكلفة: {costValue.toLocaleString()}</div>
                          </td>
                          <td className="p-4">
                            <div className="flex gap-2">
                              <button className="text-blue-500 hover:text-blue-700" title="تعديل">
                                <Edit size={16} />
                              </button>
                              <button 
                                className="text-red-500 hover:text-red-700"
                                onClick={() => {
                                  if (confirm(`هل أنت متأكد من حذف المنتج "${p.name}"؟`)) {
                                    setProducts(products.filter(product => product.id !== p.id));
                                  }
                                }}
                                title="حذف"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                    )})}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'clients' && (
          <div className="space-y-6">
            {/* إضافة عميل جديد */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                <UserPlus size={20} /> تسجيل عميل جديد
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">اسم العميل *</label>
                  <input 
                    type="text" 
                    className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                    value={newCustomer.name}
                    onChange={(e) => setNewCustomer({...newCustomer, name: e.target.value})}
                    placeholder="الاسم الكامل للعميل"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">نوع العميل</label>
                  <select 
                    className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                    value={newCustomer.type}
                    onChange={(e) => setNewCustomer({...newCustomer, type: e.target.value})}
                  >
                    <option value="زبون عادي">زبون عادي</option>
                    <option value="موزع">موزع</option>
                    <option value="شركة">شركة</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">رقم الهاتف *</label>
                  <input 
                    type="text" 
                    className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                    value={newCustomer.phone}
                    onChange={(e) => setNewCustomer({...newCustomer, phone: e.target.value})}
                    placeholder="771234567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">الحد الائتماني</label>
                  <input 
                    type="number" 
                    className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                    value={newCustomer.credit_limit}
                    onChange={(e) => setNewCustomer({...newCustomer, credit_limit: parseInt(e.target.value) || 0})}
                    placeholder="0 للزبون العادي"
                    disabled={newCustomer.type === 'زبون عادي'}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-bold text-slate-600 mb-2">العنوان</label>
                <input 
                  type="text" 
                  className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                  value={newCustomer.address}
                  onChange={(e) => setNewCustomer({...newCustomer, address: e.target.value})}
                  placeholder="عنوان العميل"
                />
              </div>

              <button 
                onClick={addCustomer}
                className="mt-6 bg-gradient-to-r from-blue-500 to-cyan-600 text-white px-8 py-3 rounded-xl font-bold hover:from-blue-600 hover:to-cyan-700 transition-all shadow-lg flex items-center gap-2 mx-auto"
              >
                <UserPlus size={18} /> إضافة العميل
              </button>
            </div>

            {/* إحصائيات العملاء */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl border shadow-sm">
                <p className="text-xs text-slate-400 mb-1">إجمالي العملاء</p>
                <h4 className="text-2xl font-black text-blue-900">{customers.length}</h4>
              </div>
              <div className="bg-white p-4 rounded-xl border shadow-sm">
                <p className="text-xs text-slate-400 mb-1">إجمالي المديونيات</p>
                <h4 className="text-2xl font-black text-red-600">
                  {customers.reduce((sum, c) => sum + (c.balance < 0 ? Math.abs(c.balance) : 0), 0).toLocaleString()} {STORE_CONFIG.currency}
                </h4>
              </div>
              <div className="bg-white p-4 rounded-xl border shadow-sm">
                <p className="text-xs text-slate-400 mb-1">عدد الموزعين</p>
                <h4 className="text-2xl font-black text-purple-600">
                  {customers.filter(c => c.type === 'موزع').length}
                </h4>
              </div>
              <div className="bg-white p-4 rounded-xl border shadow-sm">
                <p className="text-xs text-slate-400 mb-1">العملاء الجدد (هذا الشهر)</p>
                <h4 className="text-2xl font-black text-green-600">
                  {customers.filter(c => {
                    const regDate = new Date(c.registration_date);
                    const monthAgo = new Date();
                    monthAgo.setMonth(monthAgo.getMonth() - 1);
                    return regDate > monthAgo;
                  }).length}
                </h4>
              </div>
            </div>
            
            {/* قائمة العملاء */}
            <div className="bg-white rounded-2xl shadow-lg">
              <div className="p-6 border-b bg-gradient-to-r from-slate-50 to-white flex justify-between items-center">
                <div className="relative w-1/3">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input 
                    type="text" 
                    placeholder="بحث عن عميل..." 
                    className="w-full pr-10 pl-4 py-2 rounded-lg border text-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <span className="text-sm text-slate-500">
                  مديونيات: {customerBalances.length} عميل | إجمالي: {customerBalances.reduce((sum, c) => sum + Math.abs(c.balance), 0).toLocaleString()} {STORE_CONFIG.currency}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-right">
                  <thead className="bg-gradient-to-r from-slate-100 to-slate-50 text-slate-600 text-sm uppercase">
                    <tr>
                      <th className="p-4">الاسم / الرقم</th>
                      <th className="p-4">التصنيف</th>
                      <th className="p-4">الهاتف / العنوان</th>
                      <th className="p-4">الرصيد</th>
                      <th className="p-4">آخر عملية</th>
                      <th className="p-4">إجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y text-sm">
                    {filteredCustomers.map(c => (
                      <tr key={c.id} className="hover:bg-slate-50">
                        <td className="p-4">
                          <div className="font-bold">{c.name}</div>
                          <div className="text-[10px] text-slate-400">#{c.id}</div>
                          <div className="text-xs text-slate-500 mt-1">
                            مسجل: {c.registration_date}
                          </div>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                            c.type === 'موزع' ? 'bg-purple-100 text-purple-700' : 
                            c.type === 'شركة' ? 'bg-amber-100 text-amber-700' : 
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {c.type}
                          </span>
                          {c.credit_limit > 0 && (
                            <div className="text-xs text-slate-500 mt-1">
                              الحد: {c.credit_limit.toLocaleString()}
                            </div>
                          )}
                        </td>
                        <td className="p-4">
                          <div className="font-medium">{c.phone}</div>
                          <div className="text-xs text-slate-400">{c.address}</div>
                        </td>
                        <td className="p-4">
                          <div className={`font-bold ${c.balance < 0 ? 'text-red-500' : 'text-green-500'}`}>
                            {c.balance.toLocaleString()} {STORE_CONFIG.currency}
                          </div>
                          <div className="text-xs text-slate-500">
                            إجمالي المشتريات: {c.total_purchases.toLocaleString()}
                          </div>
                        </td>
                        <td className="p-4 text-slate-400 text-xs">{c.last_purchase}</td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button className="text-blue-500 hover:text-blue-700" title="تعديل">
                              <Edit size={16} />
                            </button>
                            <button 
                              className="text-green-500 hover:text-green-700"
                              onClick={() => {
                                setSelectedCustomer(c);
                                setActiveTab('pos');
                              }}
                              title="بيع للعميل"
                            >
                              <ShoppingCart size={16} />
                            </button>
                            <button 
                              className="text-red-500 hover:text-red-700"
                              onClick={() => {
                                if (confirm(`هل أنت متأكد من حذف العميل "${c.name}"؟`)) {
                                  setCustomers(customers.filter(customer => customer.id !== c.id));
                                }
                              }}
                              title="حذف"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'purchases' && (
          <div className="space-y-6">
            {/* إضافة شراء جديد */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                <Truck size={20} /> تسجيل مشتريات جديدة
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600">اختر المنتج *</label>
                  <select 
                    className="w-full p-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 outline-none"
                    value={newPurchase.productId}
                    onChange={(e) => setNewPurchase({...newPurchase, productId: e.target.value})}
                  >
                    <option value="">-- اختر منتج --</option>
                    {products.map(product => (
                      <option key={product.id} value={product.id}>{product.name} ({product.code})</option>
                    ))}
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600">اسم المورد</label>
                  <select 
                    className="w-full p-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 outline-none"
                    value={newPurchase.supplierId}
                    onChange={(e) => setNewPurchase({...newPurchase, supplierId: e.target.value})}
                  >
                    <option value="">-- اختر مورد --</option>
                    {suppliers.map(supplier => (
                      <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
                    ))}
                    <option value="new">+ إضافة مورد جديد</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600">عدد الكراتين *</label>
                  <input 
                    type="number"
                    className="w-full p-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 outline-none"
                    value={newPurchase.cartonQty}
                    onChange={(e) => setNewPurchase({...newPurchase, cartonQty: parseInt(e.target.value) || 0})}
                    min="0"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600">سعر الكرتون *</label>
                  <input 
                    type="number"
                    className="w-full p-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 outline-none"
                    value={newPurchase.pricePerCarton}
                    onChange={(e) => setNewPurchase({...newPurchase, pricePerCarton: parseFloat(e.target.value) || 0})}
                    min="0"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600">عدد الحبات الزائدة</label>
                  <input 
                    type="number"
                    className="w-full p-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 outline-none"
                    value={newPurchase.unitQty}
                    onChange={(e) => setNewPurchase({...newPurchase, unitQty: parseInt(e.target.value) || 0})}
                    min="0"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600">طريقة الدفع</label>
                  <select 
                    className="w-full p-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 outline-none"
                    value={newPurchase.paymentMethod}
                    onChange={(e) => setNewPurchase({...newPurchase, paymentMethod: e.target.value})}
                  >
                    <option value="cash">نقدي</option>
                    <option value="transfer">تحويل بنكي</option>
                    <option value="credit">آجل</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600">رقم الفاتورة</label>
                  <input 
                    type="text"
                    className="w-full p-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 outline-none"
                    placeholder="رقم فاتورة الشراء"
                    value={newPurchase.invoice_number}
                    onChange={(e) => setNewPurchase({...newPurchase, invoice_number: e.target.value})}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600">المجموع</label>
                  <div className="w-full p-2 border-2 border-slate-200 rounded-lg bg-slate-50 font-bold">
                    {(newPurchase.cartonQty * newPurchase.pricePerCarton).toLocaleString()} {STORE_CONFIG.currency}
                  </div>
                </div>
              </div>
              
              <div className="mt-4 space-y-2">
                <label className="text-sm font-bold text-slate-600">ملاحظات</label>
                <textarea 
                  className="w-full p-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 outline-none h-24"
                  placeholder="ملاحظات إضافية..."
                  value={newPurchase.notes}
                  onChange={(e) => setNewPurchase({...newPurchase, notes: e.target.value})}
                />
              </div>
              
              <button 
                onClick={addPurchase}
                className="w-full mt-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-bold hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg"
              >
                حفظ عملية الشراء
              </button>
            </div>

            {/* سجل المشتريات */}
            <div className="bg-white rounded-2xl shadow-lg">
              <div className="p-6 border-b">
                <h3 className="font-bold text-lg">سجل المشتريات</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-right">
                  <thead className="bg-gradient-to-r from-slate-100 to-slate-50 text-slate-600 text-sm">
                    <tr>
                      <th className="p-4">التاريخ</th>
                      <th className="p-4">رقم الفاتورة</th>
                      <th className="p-4">المنتج</th>
                      <th className="p-4">الكمية</th>
                      <th className="p-4">المورد</th>
                      <th className="p-4">الإجمالي</th>
                      <th className="p-4">طريقة الدفع</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {purchases.slice(0, 10).map(p => (
                      <tr key={p.id} className="hover:bg-slate-50">
                        <td className="p-4 text-sm">{p.date}</td>
                        <td className="p-4 font-mono">{p.invoice_number}</td>
                        <td className="p-4 font-bold">{p.productName}</td>
                        <td className="p-4">
                          <div>{p.cartonQty} كرتون</div>
                          <div className="text-xs text-slate-500">+ {p.unitQty} حبة</div>
                        </td>
                        <td className="p-4">{suppliers.find(s => s.id === parseInt(p.supplierId))?.name || 'غير محدد'}</td>
                        <td className="p-4 font-bold text-blue-600">{p.total.toLocaleString()} {STORE_CONFIG.currency}</td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded text-xs ${
                            p.paymentMethod === 'cash' ? 'bg-green-100 text-green-700' :
                            p.paymentMethod === 'transfer' ? 'bg-blue-100 text-blue-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {p.paymentMethod === 'cash' ? 'نقدي' : 
                             p.paymentMethod === 'transfer' ? 'تحويل' : 'آجل'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'expenses' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* تسجيل مصروف جديد */}
            <div className="bg-white p-6 rounded-2xl border shadow-lg">
              <h3 className="font-bold mb-4 flex items-center gap-2 text-red-600">
                <Wallet size={18} /> تسجيل مصروف جديد
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500">نوع المصروف *</label>
                    <select 
                      className="w-full p-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 outline-none"
                      value={newExpense.type}
                      onChange={(e) => setNewExpense({...newExpense, type: e.target.value})}
                    >
                      <option value="مصاريف محل">مصاريف محل (كهرباء، ماء)</option>
                      <option value="سلف عمال">سلف عمال</option>
                      <option value="صيانة">صيانة</option>
                      <option value="نقل وشحن">نقل وشحن</option>
                      <option value="إيجار">إيجار</option>
                      <option value="أخرى">أخرى</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500">المبلغ *</label>
                    <input 
                      type="number" 
                      className="w-full p-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 outline-none" 
                      placeholder="0.00"
                      value={newExpense.amount}
                      onChange={(e) => setNewExpense({...newExpense, amount: parseFloat(e.target.value) || 0})}
                      min="0"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">اسم العامل (في حال سلفة)</label>
                  <select 
                    className="w-full p-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 outline-none"
                    value={newExpense.employee_id}
                    onChange={(e) => setNewExpense({...newExpense, employee_id: e.target.value})}
                  >
                    <option value="">-- اختر عامل --</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>{emp.name} (رصيد: {emp.balance.toLocaleString()})</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">طريقة الدفع</label>
                  <select 
                    className="w-full p-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 outline-none"
                    value={newExpense.payment_method}
                    onChange={(e) => setNewExpense({...newExpense, payment_method: e.target.value})}
                  >
                    <option value="cash">نقدي</option>
                    <option value="transfer">تحويل بنكي</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500">ملاحظات / وصف الحالة</label>
                  <textarea 
                    className="w-full p-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 outline-none h-24" 
                    placeholder="اكتب التفاصيل هنا..."
                    value={newExpense.notes}
                    onChange={(e) => setNewExpense({...newExpense, notes: e.target.value})}
                  ></textarea>
                </div>
                <button 
                  onClick={addExpense}
                  className="w-full py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-xl font-bold hover:from-red-600 hover:to-pink-700 transition-all shadow-lg"
                >
                  حفظ المصروف
                </button>
              </div>
            </div>

            {/* سجل المصروفات */}
            <div className="bg-white p-6 rounded-2xl border shadow-lg">
              <h3 className="font-bold mb-4">آخر المصروفات المسجلة</h3>
              <div className="space-y-3">
                {expenses.slice(0, 10).map(expense => (
                  <div key={expense.id} className="p-3 bg-gradient-to-r from-slate-50 to-white rounded-xl flex justify-between items-center border-r-4 border-red-400">
                    <div>
                      <h4 className="font-bold text-sm">{expense.type}</h4>
                      <p className="text-[10px] text-slate-400">
                        {expense.date} | {expense.employee_id ? `للعامل: ${employees.find(e => e.id === parseInt(expense.employee_id))?.name || 'غير معروف'}` : ''}
                      </p>
                      {expense.notes && (
                        <p className="text-xs text-slate-600 mt-1">{expense.notes}</p>
                      )}
                    </div>
                    <span className="font-bold text-red-600">{expense.amount.toLocaleString()} {STORE_CONFIG.currency}</span>
                  </div>
                ))}
                {expenses.length === 0 && (
                  <div className="text-center py-12 text-slate-400">
                    <Wallet size={48} className="mx-auto mb-4 opacity-50" />
                    <p>لا توجد مصروفات مسجلة</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="space-y-6">
            {/* خيارات الفترة */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                <Calendar size={20} /> تقارير وإحصائيات
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">من تاريخ</label>
                  <input 
                    type="date" 
                    className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                    value={reportPeriod.start}
                    onChange={(e) => setReportPeriod({...reportPeriod, start: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-600 mb-2">إلى تاريخ</label>
                  <input 
                    type="date" 
                    className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                    value={reportPeriod.end}
                    onChange={(e) => setReportPeriod({...reportPeriod, end: e.target.value})}
                  />
                </div>
              </div>

              {/* بطاقات إحصائيات الفترة */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[
                  { 
                    label: 'إجمالي المبيعات', 
                    value: profitLoss.revenue.toLocaleString(), 
                    color: 'from-blue-500 to-cyan-500',
                    suffix: ` ${STORE_CONFIG.currency}`
                  },
                  { 
                    label: 'صافي الربح', 
                    value: profitLoss.netProfit.toLocaleString(), 
                    color: profitLoss.netProfit >= 0 ? 'from-green-500 to-emerald-500' : 'from-red-500 to-pink-500',
                    suffix: ` ${STORE_CONFIG.currency}`
                  },
                  { 
                    label: 'إجمالي المصروفات', 
                    value: profitLoss.expenses.toLocaleString(), 
                    color: 'from-amber-500 to-orange-500',
                    suffix: ` ${STORE_CONFIG.currency}`
                  },
                  { 
                    label: 'عدد الفواتير', 
                    value: sales.filter(s => {
                      const saleDate = new Date(s.timestamp);
                      const start = new Date(reportPeriod.start);
                      const end = new Date(reportPeriod.end);
                      end.setHours(23, 59, 59, 999);
                      return saleDate >= start && saleDate <= end;
                    }).length, 
                    color: 'from-purple-500 to-pink-500',
                    suffix: ' فاتورة'
                  },
                ].map((stat, i) => (
                  <div key={i} className="bg-white rounded-xl border shadow-sm p-6 text-center hover:shadow-md transition-shadow">
                    <div className={`text-lg font-bold mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                      {stat.label}
                    </div>
                    <div className="text-2xl font-black text-slate-800">
                      {stat.value}{stat.suffix}
                    </div>
                  </div>
                ))}
              </div>

              {/* تقرير مفصل */}
              <div className="bg-gradient-to-r from-slate-50 to-white rounded-xl p-6 border shadow-sm">
                <h4 className="font-bold text-lg mb-4">تقرير مفصل للفترة</h4>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-slate-600">إجمالي الإيرادات:</span>
                        <span className="font-bold">{profitLoss.revenue.toLocaleString()} {STORE_CONFIG.currency}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">تكلفة البضاعة المباعة:</span>
                        <span className="font-bold text-red-600">{profitLoss.costOfGoods.toLocaleString()} {STORE_CONFIG.currency}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">إجمالي الربح:</span>
                        <span className="font-bold text-green-600">{profitLoss.grossProfit.toLocaleString()} {STORE_CONFIG.currency}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-slate-600">إجمالي المصروفات:</span>
                        <span className="font-bold text-amber-600">{profitLoss.expenses.toLocaleString()} {STORE_CONFIG.currency}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">إجمالي المشتريات:</span>
                        <span className="font-bold text-blue-600">{profitLoss.purchases.toLocaleString()} {STORE_CONFIG.currency}</span>
                      </div>
                      <div className="flex justify-between text-lg font-bold pt-2 border-t">
                        <span>صافي الربح:</span>
                        <span className={profitLoss.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}>
                          {profitLoss.netProfit.toLocaleString()} {STORE_CONFIG.currency}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white p-8 rounded-2xl border shadow-lg">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold text-center mb-8">إعدادات النظام</h2>
              
              <div className="space-y-6">
                {/* معلومات المحل */}
                <div className="p-6 border rounded-xl">
                  <h3 className="font-bold mb-4 text-blue-900">معلومات المحل الأساسية</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-600 mb-2">اسم المحل</label>
                      <input 
                        type="text" 
                        className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                        defaultValue={STORE_CONFIG.name}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-600 mb-2">رقم الهاتف</label>
                      <input 
                        type="text" 
                        className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                        defaultValue={STORE_CONFIG.phone}
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-bold text-slate-600 mb-2">العنوان</label>
                      <input 
                        type="text" 
                        className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                        defaultValue={STORE_CONFIG.address}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-600 mb-2">صاحب المحل</label>
                      <input 
                        type="text" 
                        className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                        defaultValue={STORE_CONFIG.owner}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-600 mb-2">نوع النشاط</label>
                      <input 
                        type="text" 
                        className="w-full p-3 rounded-lg border-2 border-slate-200 focus:border-blue-500 outline-none"
                        defaultValue={STORE_CONFIG.type}
                      />
                    </div>
                  </div>
                </div>

                {/* النسخ الاحتياطي */}
                <div className="p-6 border rounded-xl">
                  <h3 className="font-bold mb-4 text-green-900">النسخ الاحتياطي والاستعادة</h3>
                  <div className="space-y-4">
                    <p className="text-slate-600">احفظ نسخة احتياطية من جميع بيانات النظام لتجنب فقدانها.</p>
                    <div className="flex gap-4">
                      <button
                        onClick={exportData}
                        className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white p-3 rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-md"
                      >
                        <Download size={18} /> تصدير نسخة احتياطية
                      </button>
                      <label className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-600 text-white p-3 rounded-lg hover:from-blue-600 hover:to-cyan-700 cursor-pointer transition-all shadow-md">
                        <Upload size={18} /> استيراد نسخة احتياطية
                        <input type="file" accept=".json" onChange={importData} className="hidden" />
                      </label>
                    </div>
                  </div>
                </div>

                {/* تنظيف النظام */}
                <div className="p-6 border rounded-xl">
                  <h3 className="font-bold mb-4 text-red-900">تنظيف النظام</h3>
                  <div className="space-y-4">
                    <p className="text-slate-600">⚠️ تحذير: هذه الإجراءات لا يمكن التراجع عنها</p>
                    <button
                      onClick={clearAllData}
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-pink-600 text-white p-3 rounded-lg hover:from-red-600 hover:to-pink-700 transition-all shadow-md"
                    >
                      <Trash2 size={18} /> مسح جميع البيانات
                    </button>
                  </div>
                </div>

                {/* إحصاءات النظام */}
                <div className="p-6 border rounded-xl">
                  <h3 className="font-bold mb-4 text-purple-900">إحصائيات النظام</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gradient-to-r from-slate-50 to-white rounded-lg border">
                      <p className="text-sm text-slate-500 mb-1">عدد المنتجات</p>
                      <p className="text-xl font-bold">{products.length}</p>
                    </div>
                    <div className="p-3 bg-gradient-to-r from-slate-50 to-white rounded-lg border">
                      <p className="text-sm text-slate-500 mb-1">عدد العملاء</p>
                      <p className="text-xl font-bold">{customers.length}</p>
                    </div>
                    <div className="p-3 bg-gradient-to-r from-slate-50 to-white rounded-lg border">
                      <p className="text-sm text-slate-500 mb-1">عدد الفواتير</p>
                      <p className="text-xl font-bold">{sales.length}</p>
                    </div>
                    <div className="p-3 bg-gradient-to-r from-slate-50 to-white rounded-lg border">
                      <p className="text-sm text-slate-500 mb-1">حجم البيانات</p>
                      <p className="text-xl font-bold">
                        {(JSON.stringify(localStorage).length / 1024).toFixed(2)} كيلوبايت
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-bold hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg flex items-center gap-2">
                    <Save size={18} /> حفظ الإعدادات
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* فاتورة المعاينة */}
      {showReceipt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-4xl w-full max-h-[90vh] overflow-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-blue-900">معاينة الفاتورة</h2>
              <button 
                onClick={() => setShowReceipt(null)} 
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ✕
              </button>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <div className="text-center mb-6">
                <h1 className="text-3xl font-bold text-blue-900">{STORE_CONFIG.name}</h1>
                <p className="text-gray-600">{STORE_CONFIG.address}</p>
                <p className="text-gray-600">{STORE_CONFIG.phone}</p>
                <p className="text-gray-600">{STORE_CONFIG.type}</p>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div>
                  <p className="text-sm text-gray-500">رقم الفاتورة</p>
                  <p className="font-bold">#{showReceipt.invoice_number}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">التاريخ</p>
                  <p className="font-bold">{showReceipt.date}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">العميل</p>
                  <p className="font-bold">{showReceipt.customer}</p>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead className="bg-blue-900 text-white">
                    <tr>
                      <th className="p-3 text-right">المنتج</th>
                      <th className="p-3 text-center">الكمية</th>
                      <th className="p-3 text-center">السعر</th>
                      <th className="p-3 text-center">المجموع</th>
                    </tr>
                  </thead>
                  <tbody>
                    {showReceipt.items.map((item, index) => (
                      <tr key={index} className="border-b">
                        <td className="p-3">
                          <div className="font-bold">{item.name}</div>
                          <div className="text-sm text-gray-500">
                            {item.type === 'cold' ? 'بارد ❄️' : 
                             item.type === 'warm' ? 'دافئ ☀️' : 'ثلج 🧊'}
                          </div>
                        </td>
                        <td className="p-3 text-center">{item.quantity}</td>
                        <td className="p-3 text-center">{item.price.toLocaleString()} {STORE_CONFIG.currency}</td>
                        <td className="p-3 text-center font-bold">{(item.price * item.quantity).toLocaleString()} {STORE_CONFIG.currency}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-6 p-4 bg-white rounded-lg border">
                <div className="flex justify-between mb-2">
                  <span>المجموع الفرعي:</span>
                  <span>{showReceipt.subtotal.toLocaleString()} {STORE_CONFIG.currency}</span>
                </div>
                {showReceipt.discount > 0 && (
                  <div className="flex justify-between mb-2 text-red-600">
                    <span>الخصم:</span>
                    <span>-{showReceipt.discount.toLocaleString()} {STORE_CONFIG.currency}</span>
                  </div>
                )}
                <div className="flex justify-between text-xl font-bold pt-2 border-t">
                  <span>الإجمالي:</span>
                  <span className="text-blue-900">{showReceipt.total.toLocaleString()} {STORE_CONFIG.currency}</span>
                </div>
                {showReceipt.paymentMethod === 'cash' && (
                  <>
                    <div className="flex justify-between mt-2">
                      <span>المستلم:</span>
                      <span>{showReceipt.cashReceived.toLocaleString()} {STORE_CONFIG.currency}</span>
                    </div>
                    <div className="flex justify-between mt-2">
                      <span>الباقي:</span>
                      <span className="text-green-600">{showReceipt.change.toLocaleString()} {STORE_CONFIG.currency}</span>
                    </div>
                  </>
                )}
                {showReceipt.notes && (
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-sm text-gray-600">ملاحظات: {showReceipt.notes}</p>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex justify-center gap-4">
              <button
                onClick={() => printReceipt(showReceipt)}
                className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition-all"
              >
                <Printer size={20} /> طباعة الفاتورة مرة أخرى
              </button>
              <button
                onClick={() => setShowReceipt(null)}
                className="flex items-center gap-2 bg-gray-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-700 transition-all"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;