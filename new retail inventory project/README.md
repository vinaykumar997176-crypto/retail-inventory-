# Retail Inventory and Sales Management System

## Overview
This project is a complete Retail Inventory and Sales Management System built as a modern single-page web application. It helps retail shops manage products, stock, customers, invoices, credit bills, and sales performance analysis.

## What the project does
- Add, update, and remove products with stock quantity, selling price, purchase cost, category, and SKU.
- Manage customer records including name, phone, email, and notes.
- Create invoices and credit bills with product selection, quantity, discount, and payment type.
- Track sales history, profit per sale, and total revenue.
- View dashboard summaries for stock alerts, total sales, profit, and top-performing products.
- Save all data in the browser using `localStorage`.
- Run locally using a static web server with `main.py`.

## Features
- Product management
- Stock control
- Customer management
- Billing and credit invoices
- Sales records and profit calculations
- Dashboard analytics and sales insights
- Search and filtering for products, customers, and invoices
- Responsive visual design with a clean retail dashboard layout

## Files and structure
- `index.html` — main page and UI layout
- `style.css` — responsive styling and visual design
- `app.js` — application logic, data storage, rendering, and user interaction
- `main.py` — local static server for running the application
- `README.md` — project overview and development guide

## How to run
### Option 1: Open directly in browser
1. Open `index.html` in your browser.
2. Use the application immediately.

### Option 2: Run via Python local server
1. Open a terminal in this folder.
2. Run:
   ```bash
   python3 main.py
   ```
3. Open `http://127.0.0.1:8000` in your browser.

## Development guide
### Customize product fields
- Update the product form in `index.html`.
- Update the `renderProductRow` and `handleProductForm` logic in `app.js`.

### Add a new report or chart
- Add a new section in `index.html`.
- Add a render function in `app.js` to populate it.

### Reset data
- Use the `Reset Application Data` button in the app footers.

## Notes
- Data is stored locally in the browser. Clearing browser storage will remove saved products, customers, and invoices.
- The system is designed for a college project and can be extended into a full backend-powered application later.
