const STORAGE_KEY = 'retailInventorySystem_v1';
const VALID_LOGIN = {
  email: 'vinay@0001.com',
  password: '9910615589'
};
let state = {
  products: [],
  customers: [],
  sales: [],
  invoiceDraft: { items: [], customerId: null, type: 'cash', discount: 0 }
};

const elements = {
  loginScreen: document.getElementById('loginScreen'),
  appShell: document.querySelector('.app-shell'),
  loginForm: document.getElementById('loginForm'),
  loginUsername: document.getElementById('loginUsername'),
  loginPassword: document.getElementById('loginPassword'),
  loginError: document.getElementById('loginError'),
  featuresMenuLink: document.getElementById('featuresMenuLink'),
  featuresPanel: document.getElementById('featuresPanel'),
  closeFeaturesPanel: document.getElementById('closeFeaturesPanel'),
  sections: document.querySelectorAll('.section'),
  menuItems: document.querySelectorAll('.menu-item'),
  summaryProducts: document.getElementById('summaryProducts'),
  summaryCustomers: document.getElementById('summaryCustomers'),
  summarySales: document.getElementById('summarySales'),
  summaryProfit: document.getElementById('summaryProfit'),
  lowStockList: document.getElementById('lowStockList'),
  topProducts: document.getElementById('topProducts'),
  recentInvoices: document.getElementById('recentInvoices'),
  productsTable: document.getElementById('productsTable'),
  customersTable: document.getElementById('customersTable'),
  salesTable: document.getElementById('salesTable'),
  productProfitTable: document.getElementById('productProfitTable'),
  reportRevenue: document.getElementById('reportRevenue'),
  reportProfit: document.getElementById('reportProfit'),
  reportCreditSales: document.getElementById('reportCreditSales'),
  reportAverageSale: document.getElementById('reportAverageSale'),
  reportSalesCount: document.getElementById('reportSalesCount'),
  invoiceCustomer: document.getElementById('invoiceCustomer'),
  invoiceType: document.getElementById('invoiceType'),
  invoiceDiscount: document.getElementById('invoiceDiscount'),
  invoiceItems: document.getElementById('invoiceItems'),
  invoiceSubtotal: document.getElementById('invoiceSubtotal'),
  invoiceDiscountAmount: document.getElementById('invoiceDiscountAmount'),
  invoiceTotal: document.getElementById('invoiceTotal'),
  productModal: document.getElementById('productModal'),
  customerModal: document.getElementById('customerModal'),
  productModalTitle: document.getElementById('productModalTitle'),
  customerModalTitle: document.getElementById('customerModalTitle'),
  productSku: document.getElementById('productSku'),
  productName: document.getElementById('productName'),
  productCategory: document.getElementById('productCategory'),
  productStock: document.getElementById('productStock'),
  productPrice: document.getElementById('productPrice'),
  productCost: document.getElementById('productCost'),
  editingProductId: document.getElementById('editingProductId'),
  customerName: document.getElementById('customerName'),
  customerPhone: document.getElementById('customerPhone'),
  customerEmail: document.getElementById('customerEmail'),
  customerNotes: document.getElementById('customerNotes'),
  editingCustomerId: document.getElementById('editingCustomerId'),
  searchProducts: document.getElementById('searchProducts'),
  searchCustomers: document.getElementById('searchCustomers'),
  searchSales: document.getElementById('searchSales')
};

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      state = JSON.parse(raw);
      if (!state.invoiceDraft) state.invoiceDraft = { items: [], customerId: null, type: 'cash', discount: 0 };
    } catch (error) {
      console.error('Could not parse saved data:', error);
    }
  } else {
    state = {
      products: [],
      customers: [],
      sales: [],
      invoiceDraft: { items: [], customerId: null, type: 'cash', discount: 0 }
    };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatCurrency(value) {
  return `₹${Number(value || 0).toFixed(2)}`;
}

function showSection(sectionId) {
  elements.sections.forEach(section => section.classList.toggle('active-section', section.id === sectionId));
  elements.menuItems.forEach(item => item.classList.toggle('active', item.dataset.section === sectionId));
}

function bindNavigation() {
  elements.menuItems.forEach(item => {
    item.addEventListener('click', () => showSection(item.dataset.section));
  });
}

function getNextId(collection) {
  return collection.length ? Math.max(...collection.map(item => item.id)) + 1 : 1;
}

function addSampleData() {
  if (state.products.length === 0 && state.customers.length === 0 && state.sales.length === 0) {
    state.products.push(
      { id: 1, sku: 'PRD-001', name: 'Blue Denim Shirt', category: 'Apparel', stock: 34, price: 850, cost: 520 },
      { id: 2, sku: 'PRD-002', name: 'Wireless Mouse', category: 'Electronics', stock: 18, price: 450, cost: 260 },
      { id: 3, sku: 'PRD-003', name: 'Coffee Mug', category: 'Gifts', stock: 50, price: 180, cost: 90 }
    );
    state.customers.push(
      { id: 1, name: 'Riya Sharma', phone: '9876543210', email: 'riya@example.com', notes: 'Loyal customer' },
      { id: 2, name: 'Aman Patel', phone: '9012345678', email: 'aman@example.com', notes: 'Credit allowed' }
    );
    const invoice = {
      id: 1,
      number: 'INV-1001',
      customerId: 1,
      date: new Date().toISOString(),
      type: 'cash',
      discount: 0,
      items: [{ productId: 1, qty: 2, price: 850, cost: 520 }, { productId: 3, qty: 3, price: 180, cost: 90 }]
    };
    state.sales.push(invoice);
    invoice.items.forEach(item => {
      const product = state.products.find(product => product.id === item.productId);
      if (product) product.stock = Math.max(0, product.stock - item.qty);
    });
  }
}

function getCustomerName(id) {
  const customer = state.customers.find(customer => customer.id === id);
  return customer ? customer.name : 'Guest';
}

function getProductName(id) {
  const product = state.products.find(product => product.id === id);
  return product ? product.name : 'Unknown Product';
}

function calculateInvoiceTotals(invoice) {
  const subtotal = invoice.items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const discountAmount = subtotal * (invoice.discount / 100);
  return {
    subtotal,
    discountAmount,
    total: subtotal - discountAmount
  };
}

function calculateProfit(invoice) {
  return invoice.items.reduce((profit, item) => profit + item.qty * (item.price - item.cost), 0);
}

function renderDashboard() {
  elements.summaryProducts.textContent = state.products.length;
  elements.summaryCustomers.textContent = state.customers.length;
  elements.summarySales.textContent = state.sales.length;
  const totalProfit = state.sales.reduce((sum, invoice) => sum + calculateProfit(invoice), 0);
  elements.summaryProfit.textContent = formatCurrency(totalProfit);

  const lowStock = state.products.filter(p => p.stock <= 10).slice(0, 5);
  elements.lowStockList.innerHTML = lowStock.length
    ? lowStock.map(p => `<li>${p.name} — ${p.stock} left</li>`).join('')
    : '<li>No low-stock products.</li>';

  const salesByProduct = state.sales.reduce((map, invoice) => {
    invoice.items.forEach(item => {
      map[item.productId] = map[item.productId] || { qty: 0, profit: 0 };
      map[item.productId].qty += item.qty;
      map[item.productId].profit += item.qty * (item.price - item.cost);
    });
    return map;
  }, {});

  const topProducts = Object.entries(salesByProduct)
    .map(([productId, stats]) => ({ productId: Number(productId), qty: stats.qty }))
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 5);

  elements.topProducts.innerHTML = topProducts.length
    ? topProducts.map(item => `<li>${getProductName(item.productId)} — ${item.qty} sold</li>`).join('')
    : '<li>No sales yet.</li>';

  elements.recentInvoices.innerHTML = state.sales
    .slice(-5)
    .reverse()
    .map(invoice => {
      const totals = calculateInvoiceTotals(invoice);
      return `<tr><td>${invoice.number}</td><td>${getCustomerName(invoice.customerId)}</td><td>${formatCurrency(totals.total)}</td><td>${invoice.type}</td></tr>`;
    })
    .join('') || '<tr><td colspan="4">No invoices created.</td></tr>';
}

function renderProducts() {
  const query = elements.searchProducts.value.trim().toLowerCase();
  elements.productsTable.innerHTML = state.products
    .filter(product =>
      !query || [product.sku, product.name, product.category].some(value => value.toLowerCase().includes(query))
    )
    .map(product => `
      <tr>
        <td>${product.sku}</td>
        <td>${product.name}</td>
        <td>${product.category || 'General'}</td>
        <td>${product.stock}</td>
        <td>${formatCurrency(product.price)}</nobr></td>
        <td>${formatCurrency(product.cost)}</nobr></td>
        <td class="actions">
          <button class="button button-sm button-secondary" data-action="edit-product" data-id="${product.id}">Edit</button>
          <button class="button button-sm button-secondary" data-action="delete-product" data-id="${product.id}">Delete</button>
        </td>
      </tr>`)
    .join('') || '<tr><td colspan="7">No products available. Add a product to get started.</td></tr>';
}

function renderCustomers() {
  const query = elements.searchCustomers.value.trim().toLowerCase();
  elements.customersTable.innerHTML = state.customers
    .filter(customer =>
      !query || [customer.name, customer.phone, customer.email, customer.notes].some(value => (value || '').toLowerCase().includes(query))
    )
    .map(customer => `
      <tr>
        <td>${customer.name}</td>
        <td>${customer.phone || '-'}</td>
        <td>${customer.email || '-'}</td>
        <td>${customer.notes || '-'}</td>
        <td class="actions">
          <button class="button button-sm button-secondary" data-action="edit-customer" data-id="${customer.id}">Edit</button>
          <button class="button button-sm button-secondary" data-action="delete-customer" data-id="${customer.id}">Delete</button>
        </td>
      </tr>`)
    .join('') || '<tr><td colspan="5">No customers found. Add a new customer.</td></tr>';
}

function renderSales() {
  const query = elements.searchSales.value.trim().toLowerCase();
  elements.salesTable.innerHTML = state.sales
    .filter(invoice =>
      !query || [invoice.number, getCustomerName(invoice.customerId), invoice.type]
        .some(value => value.toLowerCase().includes(query))
    )
    .slice()
    .reverse()
    .map(invoice => {
      const totals = calculateInvoiceTotals(invoice);
      return `
        <tr>
          <td>${invoice.number}</td>
          <td>${getCustomerName(invoice.customerId)}</td>
          <td>${new Date(invoice.date).toLocaleDateString()}</td>
          <td>${formatCurrency(totals.total)}</td>
          <td>${formatCurrency(calculateProfit(invoice))}</td>
          <td>${invoice.type}</td>
        </tr>`;
    })
    .join('') || '<tr><td colspan="6">No sales records yet.</td></tr>';
}

function renderReports() {
  const totals = state.sales.reduce(
    (summary, invoice) => {
      const invoiceTotals = calculateInvoiceTotals(invoice);
      summary.revenue += invoiceTotals.total;
      summary.profit += calculateProfit(invoice);
      if (invoice.type === 'credit') summary.credit += invoiceTotals.total;
      return summary;
    },
    { revenue: 0, profit: 0, credit: 0 }
  );
  const count = state.sales.length;
  elements.reportRevenue.textContent = formatCurrency(totals.revenue);
  elements.reportProfit.textContent = formatCurrency(totals.profit);
  elements.reportCreditSales.textContent = formatCurrency(totals.credit);
  elements.reportAverageSale.textContent = formatCurrency(count ? totals.revenue / count : 0);
  elements.reportSalesCount.textContent = count;

  const productStats = state.sales.reduce((stats, invoice) => {
    invoice.items.forEach(item => {
      const record = stats[item.productId] || { qty: 0, profit: 0 };
      record.qty += item.qty;
      record.profit += item.qty * (item.price - item.cost);
      stats[item.productId] = record;
    });
    return stats;
  }, {});

  elements.productProfitTable.innerHTML = Object.entries(productStats)
    .map(([productId, record]) => `
      <tr>
        <td>${getProductName(Number(productId))}</td>
        <td>${record.qty}</td>
        <td>${formatCurrency(record.profit)}</td>
      </tr>`)
    .join('') || '<tr><td colspan="3">No product profit data available.</td></tr>';
}

function renderInvoiceCustomerOptions() {
  elements.invoiceCustomer.innerHTML = `
    <option value="">Select customer</option>
    ${state.customers.map(customer => `<option value="${customer.id}">${customer.name}</option>`).join('')}`;
  elements.invoiceCustomer.value = state.invoiceDraft.customerId || '';
}

function renderInvoiceItems() {
  elements.invoiceItems.innerHTML = state.invoiceDraft.items.length
    ? state.invoiceDraft.items.map((item, index) => {
      const product = state.products.find(product => product.id === item.productId) || {};
      const lineTotal = item.qty * item.price;
      return `
        <tr>
          <td>${product.name || 'Select product'}</td>
          <td><input type="number" min="1" value="${item.qty}" data-index="${index}" data-field="qty" class="item-input" /></td>
          <td><input type="number" min="0" step="0.01" value="${item.price}" data-index="${index}" data-field="price" class="item-input" /></td>
          <td>${formatCurrency(lineTotal)}</td>
          <td><button class="button button-sm button-secondary" data-action="remove-item" data-index="${index}">Remove</button></td>
        </tr>`;
    }).join('')
    : '<tr><td colspan="5">No items added. Use Add Item to build the invoice.</td></tr>';

  const totals = calculateInvoiceTotals({ items: state.invoiceDraft.items, discount: state.invoiceDraft.discount });
  elements.invoiceSubtotal.textContent = formatCurrency(totals.subtotal);
  elements.invoiceDiscountAmount.textContent = formatCurrency(totals.discountAmount);
  elements.invoiceTotal.textContent = formatCurrency(totals.total);
}

function addInvoiceItem() {
  const activeProduct = state.products[0]?.id;
  const product = state.products.find(p => p.id === activeProduct);
  if (!product) return alert('Add products before creating an invoice.');
  state.invoiceDraft.items.push({ productId: product.id, qty: 1, price: product.price, cost: product.cost });
  saveState();
  renderInvoiceItems();
}

function updateInvoiceDraft() {
  state.invoiceDraft.customerId = Number(elements.invoiceCustomer.value) || null;
  state.invoiceDraft.type = elements.invoiceType.value;
  state.invoiceDraft.discount = Number(elements.invoiceDiscount.value) || 0;
  saveState();
  renderInvoiceItems();
}

function handleInvoiceTableClick(event) {
  const action = event.target.dataset.action;
  const index = Number(event.target.dataset.index);
  if (action === 'remove-item') {
    state.invoiceDraft.items.splice(index, 1);
    saveState();
    renderInvoiceItems();
  }
}

function handleInvoiceInputChange(event) {
  if (!event.target.classList.contains('item-input')) return;
  const index = Number(event.target.dataset.index);
  const field = event.target.dataset.field;
  const value = field === 'qty' ? Math.max(1, Number(event.target.value)) : Number(event.target.value);
  state.invoiceDraft.items[index][field] = value;
  saveState();
  renderInvoiceItems();
}

function saveInvoice() {
  if (!state.invoiceDraft.items.length) return alert('Add at least one invoice item.');
  if (!state.invoiceDraft.customerId) return alert('Select a customer for the invoice.');

  const invoice = {
    id: getNextId(state.sales),
    number: `INV-${1000 + getNextId(state.sales)}`,
    customerId: state.invoiceDraft.customerId,
    date: new Date().toISOString(),
    type: state.invoiceDraft.type,
    discount: state.invoiceDraft.discount,
    items: state.invoiceDraft.items.map(item => ({ ...item }))
  };

  invoice.items.forEach(item => {
    const product = state.products.find(p => p.id === item.productId);
    if (product) product.stock = Math.max(0, product.stock - item.qty);
  });

  state.sales.push(invoice);
  state.invoiceDraft = { items: [], customerId: null, type: 'cash', discount: 0 };
  saveState();
  renderAll();
  alert(`Invoice ${invoice.number} created successfully.`);
}

function clearInvoiceDraft() {
  state.invoiceDraft = { items: [], customerId: null, type: 'cash', discount: 0 };
  saveState();
  renderInvoiceCustomerOptions();
  renderInvoiceItems();
}

function openProductModal(editId = null) {
  elements.productModalTitle.textContent = editId ? 'Edit Product' : 'Add Product';
  if (editId) {
    const product = state.products.find(product => product.id === editId);
    if (!product) return;
    elements.productSku.value = product.sku;
    elements.productName.value = product.name;
    elements.productCategory.value = product.category;
    elements.productStock.value = product.stock;
    elements.productPrice.value = product.price;
    elements.productCost.value = product.cost;
    elements.editingProductId.value = product.id;
  } else {
    elements.productSku.value = '';
    elements.productName.value = '';
    elements.productCategory.value = '';
    elements.productStock.value = 0;
    elements.productPrice.value = 0;
    elements.productCost.value = 0;
    elements.editingProductId.value = '';
  }
  elements.productModal.showModal();
}

function openCustomerModal(editId = null) {
  elements.customerModalTitle.textContent = editId ? 'Edit Customer' : 'Add Customer';
  if (editId) {
    const customer = state.customers.find(customer => customer.id === editId);
    if (!customer) return;
    elements.customerName.value = customer.name;
    elements.customerPhone.value = customer.phone;
    elements.customerEmail.value = customer.email;
    elements.customerNotes.value = customer.notes;
    elements.editingCustomerId.value = customer.id;
  } else {
    elements.customerName.value = '';
    elements.customerPhone.value = '';
    elements.customerEmail.value = '';
    elements.customerNotes.value = '';
    elements.editingCustomerId.value = '';
  }
  elements.customerModal.showModal();
}

function handleProductFormSubmit(event) {
  event.preventDefault();
  const id = Number(elements.editingProductId.value);
  const productData = {
    sku: elements.productSku.value.trim(),
    name: elements.productName.value.trim(),
    category: elements.productCategory.value.trim(),
    stock: Number(elements.productStock.value),
    price: Number(elements.productPrice.value),
    cost: Number(elements.productCost.value)
  };
  if (!productData.sku || !productData.name) return alert('Enter product SKU and name.');

  if (id) {
    const product = state.products.find(product => product.id === id);
    Object.assign(product, productData);
  } else {
    state.products.push({ id: getNextId(state.products), ...productData });
  }
  saveState();
  renderAll();
  elements.productModal.close();
}

function handleCustomerFormSubmit(event) {
  event.preventDefault();
  const id = Number(elements.editingCustomerId.value);
  const customerData = {
    name: elements.customerName.value.trim(),
    phone: elements.customerPhone.value.trim(),
    email: elements.customerEmail.value.trim(),
    notes: elements.customerNotes.value.trim()
  };
  if (!customerData.name) return alert('Enter customer name.');

  if (id) {
    const customer = state.customers.find(customer => customer.id === id);
    Object.assign(customer, customerData);
  } else {
    state.customers.push({ id: getNextId(state.customers), ...customerData });
  }
  saveState();
  renderAll();
  elements.customerModal.close();
}

function handleTableAction(event) {
  const action = event.target.dataset.action;
  const id = Number(event.target.dataset.id);
  if (action === 'edit-product') openProductModal(id);
  if (action === 'delete-product') {
    if (confirm('Delete this product?')) {
      state.products = state.products.filter(product => product.id !== id);
      saveState();
      renderAll();
    }
  }
  if (action === 'edit-customer') openCustomerModal(id);
  if (action === 'delete-customer') {
    if (confirm('Delete this customer?')) {
      state.customers = state.customers.filter(customer => customer.id !== id);
      saveState();
      renderAll();
    }
  }
}

function bindEvents() {
  document.getElementById('openProductForm').addEventListener('click', () => openProductModal());
  document.getElementById('openCustomerForm').addEventListener('click', () => openCustomerModal());
  document.getElementById('closeProductModal').addEventListener('click', () => elements.productModal.close());
  document.getElementById('closeCustomerModal').addEventListener('click', () => elements.customerModal.close());
  document.querySelector('#productModal form').addEventListener('submit', handleProductFormSubmit);
  document.querySelector('#customerModal form').addEventListener('submit', handleCustomerFormSubmit);
  document.getElementById('addInvoiceItem').addEventListener('click', addInvoiceItem);
  document.getElementById('saveInvoice').addEventListener('click', saveInvoice);
  document.getElementById('clearInvoice').addEventListener('click', clearInvoiceDraft);
  document.getElementById('resetData').addEventListener('click', () => {
    if (confirm('Reset all saved application data?')) {
      localStorage.removeItem(STORAGE_KEY);
      loadState();
      addSampleData();
      renderAll();
    }
  });
  elements.invoiceCustomer.addEventListener('change', updateInvoiceDraft);
  elements.invoiceType.addEventListener('change', updateInvoiceDraft);
  elements.invoiceDiscount.addEventListener('input', updateInvoiceDraft);
  elements.invoiceItems.addEventListener('click', handleInvoiceTableClick);
  elements.invoiceItems.addEventListener('input', handleInvoiceInputChange);
  elements.productsTable.addEventListener('click', handleTableAction);
  elements.customersTable.addEventListener('click', handleTableAction);
  elements.searchProducts.addEventListener('input', renderProducts);
  elements.searchCustomers.addEventListener('input', renderCustomers);
  elements.searchSales.addEventListener('input', renderSales);
}

function showApplication() {
  elements.loginScreen.classList.add('hidden');
  elements.appShell.classList.remove('hidden');
}

function showLogin() {
  elements.appShell.classList.add('hidden');
  elements.loginScreen.classList.remove('hidden');
  elements.loginPassword.value = '';
  elements.loginError.textContent = '';
  elements.loginUsername.focus();
}

function bindLogin() {
  elements.loginForm.addEventListener('submit', event => {
    event.preventDefault();
    const username = elements.loginUsername.value.trim().toLowerCase();
    const password = elements.loginPassword.value.trim();

    if (!username || !password) {
      elements.loginError.textContent = 'Enter both email and password.';
      return;
    }

    if (username !== VALID_LOGIN.email || password !== VALID_LOGIN.password) {
      elements.loginError.textContent = 'Invalid email or password.';
      return;
    }

    elements.loginError.textContent = '';
    showApplication();
  });

  document.getElementById('logoutButton').addEventListener('click', showLogin);
}

function openFeaturesPanel() {
  elements.loginScreen.classList.add('features-open');
  elements.featuresPanel.classList.remove('hidden');
  elements.featuresMenuLink.classList.add('active');
  elements.featuresMenuLink.querySelector('span').textContent = '⌃';
}

function closeFeaturesPanel() {
  elements.loginScreen.classList.remove('features-open');
  elements.featuresPanel.classList.add('hidden');
  elements.featuresMenuLink.classList.remove('active');
  elements.featuresMenuLink.querySelector('span').textContent = '⌄';
}

function bindFeaturesPanel() {
  elements.featuresMenuLink.addEventListener('click', event => {
    event.preventDefault();
    openFeaturesPanel();
  });
  elements.closeFeaturesPanel.addEventListener('click', closeFeaturesPanel);
}

function renderAll() {
  renderDashboard();
  renderProducts();
  renderCustomers();
  renderSales();
  renderReports();
  renderInvoiceCustomerOptions();
  renderInvoiceItems();
}

function init() {
  bindLogin();
  bindFeaturesPanel();
  bindNavigation();
  bindEvents();
  loadState();
  addSampleData();
  renderAll();
}

init();
