// Global variables
let materials = [
    { id: 1, name: 'Portland Cement', category: 'Cement', quantity: 150, price: 1200 },
    { id: 2, name: 'Steel Bars 16mm', category: 'Steel', quantity: 200, price: 4500 },
    { id: 3, name: 'Red Bricks', category: 'Bricks', quantity: 5000, price: 12 },
    { id: 4, name: 'River Sand', category: 'Sand', quantity: 300, price: 800 },
    { id: 5, name: 'Ceramic Tiles', category: 'Tiles', quantity: 120, price: 2500 },
    { id: 6, name: 'Weather Shield Paint', category: 'Paint', quantity: 80, price: 1800 }
];

let customers = [
    { id: 1, name: 'Ahmed Construction', phone: '0300-1234567', address: 'Main Road, Rawalpindi', balance: 25000 },
    { id: 2, name: 'Hassan Builders', phone: '0301-2345678', address: 'Gulberg, Lahore', balance: 15000 },
    { id: 3, name: 'Ali & Sons', phone: '0302-3456789', address: 'Saddar, Karachi', balance: 35000 },
    { id: 4, name: 'Nadeem Corporation', phone: '0303-4567890', address: 'Blue Area, Islamabad', balance: 12000 }
];

let invoices = [
    { id: 1, customerId: 1, date: '2024-11-20', total: 15000, status: 'Paid' },
    { id: 2, customerId: 2, date: '2024-11-21', total: 25000, status: 'Pending' },
    { id: 3, customerId: 3, date: '2024-11-22', total: 18000, status: 'Paid' }
];

// Navigation function
function navigateTo(page) {
    // Don't update navigation if clicking dashboard on dashboard page
    if (page === 'dashboard' && window.location.pathname.includes('index.html') || 
        (page === 'dashboard' && window.location.pathname === '/')) {
        updateDashboard();
        return;
    }

    // Navigate to different pages
    switch(page) {
        case 'dashboard':
            window.location.href = 'index.html';
            break;
        case 'inventory':
            window.location.href = 'inventory.html';
            break;
        case 'customers':
            window.location.href = 'customers.html';
            break;
        case 'invoices':
            window.location.href = 'invoices.html';
            break;
        case 'ledger':
            window.location.href = 'ledger.html';
            break;
        case 'reports':
            window.location.href = 'reports.html';
            break;
        case 'create-invoice':
            window.location.href = 'create-invoice.html';
            break;
        default:
            console.log('Page not found');
    }
}

// Modal functions
function openModal(modalId) {
    document.getElementById(modalId).classList.remove('hidden');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
}

// Form submissions
document.addEventListener('DOMContentLoaded', function() {
    // Add Material Form
    const addMaterialForm = document.getElementById('addMaterialForm');
    if (addMaterialForm) {
        addMaterialForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const newMaterial = {
                id: materials.length + 1,
                name: document.getElementById('materialName').value,
                category: document.getElementById('materialCategory').value,
                quantity: parseInt(document.getElementById('materialQuantity').value),
                price: parseFloat(document.getElementById('materialPrice').value)
            };
            
            materials.push(newMaterial);
            updateDashboard();
            closeModal('addMaterialModal');
            
            // Reset form
            this.reset();
            
            // Show success message
            showNotification('Material added successfully!', 'success');
        });
    }

    // Add Customer Form
    const addCustomerForm = document.getElementById('addCustomerForm');
    if (addCustomerForm) {
        addCustomerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const newCustomer = {
                id: customers.length + 1,
                name: document.getElementById('customerName').value,
                phone: document.getElementById('customerPhone').value,
                address: document.getElementById('customerAddress').value,
                balance: 0
            };
            
            customers.push(newCustomer);
            updateDashboard();
            closeModal('addCustomerModal');
            
            // Reset form
            this.reset();
            
            // Show success message
            showNotification('Customer added successfully!', 'success');
        });
    }

    // Initialize dashboard
    updateDashboard();
    initializeCharts();
});

// Update dashboard metrics
function updateDashboard() {
    document.getElementById('totalMaterials').textContent = materials.length;
    document.getElementById('totalCustomers').textContent = customers.length;
    
    const totalRevenue = invoices.reduce((sum, invoice) => sum + invoice.total, 0);
    document.getElementById('totalRevenue').textContent = totalRevenue.toLocaleString();
    
    const pendingPayments = invoices.filter(invoice => invoice.status === 'Pending').length;
    document.getElementById('pendingPayments').textContent = pendingPayments;
}

// Initialize charts
function initializeCharts() {
    // Daily Sales Trend Chart
    const dailySalesData = {
        x: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        y: [12000, 15000, 18000, 14000, 22000, 19000, 16000],
        type: 'scatter',
        mode: 'lines+markers',
        line: { color: '#2c5530', width: 3 },
        marker: { color: '#2c5530', size: 8 }
    };

    const dailySalesLayout = {
        title: '',
        xaxis: { title: 'Day' },
        yaxis: { title: 'Sales (PKR)' },
        margin: { t: 20, r: 20, b: 50, l: 60 },
        font: { family: 'Inter, sans-serif' }
    };

    Plotly.newPlot('dailySalesChart', [dailySalesData], dailySalesLayout, {responsive: true});

    // Weekly Sales Comparison Chart
    const weeklySalesData = {
        x: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        y: [85000, 92000, 78000, 105000],
        type: 'bar',
        marker: { color: '#2c5530' }
    };

    const weeklySalesLayout = {
        title: '',
        xaxis: { title: 'Week' },
        yaxis: { title: 'Sales (PKR)' },
        margin: { t: 20, r: 20, b: 50, l: 60 },
        font: { family: 'Inter, sans-serif' }
    };

    Plotly.newPlot('weeklySalesChart', [weeklySalesData], weeklySalesLayout, {responsive: true});
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
        type === 'success' ? 'bg-green-500 text-white' : 
        type === 'error' ? 'bg-red-500 text-white' : 
        'bg-blue-500 text-white'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-PK', {
        style: 'currency',
        currency: 'PKR'
    }).format(amount);
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('en-PK');
}

// Print functionality
function printContent(contentId, title = 'Print Document') {
    const content = document.getElementById(contentId);
    if (!content) {
        showNotification('Content not found for printing', 'error');
        return;
    }

    const printWindow = window.open('', '_blank');
    const printContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>${title}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .print-header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #2c5530; padding-bottom: 20px; }
                .print-header h1 { color: #2c5530; margin: 0; }
                .print-header p { margin: 5px 0; color: #666; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background-color: #f5f5dc; color: #2c5530; font-weight: bold; }
                .total-row { background-color: #f9f9f9; font-weight: bold; }
                .print-footer { margin-top: 30px; text-align: center; font-size: 12px; color: #666; }
                @media print {
                    .no-print { display: none; }
                }
            </style>
        </head>
        <body>
            <div class="print-header">
                <h1>Ghufran Building Materials</h1>
                <p>Invoice Report - ${new Date().toLocaleDateString('en-PK')}</p>
            </div>
            ${content.innerHTML}
            <div class="print-footer">
                <p>Generated by Ghufran Building Materials Management System</p>
                <p>Date: ${new Date().toLocaleString('en-PK')}</p>
            </div>
        </body>
        </html>
    `;
    
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.focus();
    
    // Wait for content to load before printing
    setTimeout(() => {
        printWindow.print();
        printWindow.close();
    }, 500);
}

// Excel export functionality
function exportToExcel(data, filename = 'export') {
    try {
        // Create CSV content
        let csvContent = '';
        
        // Add headers
        if (data.length > 0) {
            const headers = Object.keys(data[0]);
            csvContent += headers.join(',') + '\n';
            
            // Add data rows
            data.forEach(row => {
                const values = headers.map(header => {
                    let value = row[header];
                    // Handle special characters and commas
                    if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
                        value = '"' + value.replace(/"/g, '""') + '"';
                    }
                    return value;
                });
                csvContent += values.join(',') + '\n';
            });
        }
        
        // Create and download file
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename + '.csv');
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showNotification('Data exported successfully!', 'success');
    } catch (error) {
        showNotification('Error exporting data: ' + error.message, 'error');
    }
}

// Print invoice functionality
function printInvoice(invoiceId) {
    const invoice = window.invoices.find(i => i.id === invoiceId);
    const customer = window.customers.find(c => c.id === invoice.customerId);
    
    if (!invoice || !customer) {
        showNotification('Invoice or customer not found', 'error');
        return;
    }
    
    const printContent = `
        <div class="invoice-container">
            <div class="invoice-header">
                <h1>INVOICE</h1>
                <div class="invoice-details">
                    <p><strong>Invoice #:</strong> ${invoice.id.toString().padStart(4, '0')}</p>
                    <p><strong>Date:</strong> ${formatDate(invoice.date)}</p>
                    <p><strong>Status:</strong> ${invoice.status}</p>
                </div>
            </div>
            
            <div class="customer-info">
                <h3>Bill To:</h3>
                <p><strong>${customer.name}</strong></p>
                <p>${customer.phone}</p>
                <p>${customer.address}</p>
            </div>
            
            <table class="invoice-table">
                <thead>
                    <tr>
                        <th>Description</th>
                        <th>Quantity</th>
                        <th>Unit Price</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Building Materials</td>
                        <td>1</td>
                        <td>${formatCurrency(invoice.total)}</td>
                        <td>${formatCurrency(invoice.total)}</td>
                    </tr>
                </tbody>
            </table>
            
            <div class="invoice-total">
                <p><strong>Total: ${formatCurrency(invoice.total)}</strong></p>
            </div>
            
            <div class="invoice-footer">
                <p>Thank you for your business!</p>
                <p>Payment terms: Net 30 days</p>
            </div>
        </div>
    `;
    
    const printWindow = window.open('', '_blank');
    const printHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Invoice #${invoice.id.toString().padStart(4, '0')}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .invoice-container { max-width: 800px; margin: 0 auto; }
                .invoice-header { text-align: center; border-bottom: 2px solid #2c5530; padding-bottom: 20px; margin-bottom: 30px; }
                .invoice-header h1 { color: #2c5530; margin: 0; }
                .invoice-details { margin-top: 20px; }
                .invoice-details p { margin: 5px 0; }
                .customer-info { margin-bottom: 30px; }
                .customer-info h3 { color: #2c5530; margin-bottom: 10px; }
                .customer-info p { margin: 5px 0; }
                .invoice-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                .invoice-table th, .invoice-table td { border: 1px solid #ddd; padding: 12px; text-align: left; }
                .invoice-table th { background-color: #f5f5dc; color: #2c5530; font-weight: bold; }
                .invoice-total { text-align: right; margin: 30px 0; font-size: 18px; }
                .invoice-footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; }
                .invoice-footer p { margin: 5px 0; color: #666; }
            </style>
        </head>
        <body>
            ${printContent}
        </body>
        </html>
    `;
    
    printWindow.document.write(printHTML);
    printWindow.document.close();
    printWindow.focus();
    
    setTimeout(() => {
        printWindow.print();
        printWindow.close();
    }, 500);
}

// Search and filter functions
function searchMaterials(query) {
    return materials.filter(material => 
        material.name.toLowerCase().includes(query.toLowerCase()) ||
        material.category.toLowerCase().includes(query.toLowerCase())
    );
}

function searchCustomers(query) {
    return customers.filter(customer => 
        customer.name.toLowerCase().includes(query.toLowerCase()) ||
        customer.phone.includes(query)
    );
}

// Export functions for other pages
window.materials = materials;
window.customers = customers;
window.invoices = invoices;
window.navigateTo = navigateTo;
window.openModal = openModal;
window.closeModal = closeModal;
window.showNotification = showNotification;
window.formatCurrency = formatCurrency;
window.formatDate = formatDate;
window.searchMaterials = searchMaterials;
window.searchCustomers = searchCustomers;