// Dashboard JavaScript for Chemical Warehouse Management System

class ChemicalWarehouseDashboard {
    constructor() {
        this.init();
        this.bindEvents();
        this.loadData();
    }

    init() {
        this.currentTab = 'dashboard';
        this.products = [];
        this.alerts = [];
        this.incidents = [];
        
        // Initialize data from localStorage
        this.loadFromStorage();
    }

    bindEvents() {
        // Tab navigation
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', (e) => this.switchTab(e));
        });

        // Product form
        const addProductForm = document.getElementById('addProductForm');
        if (addProductForm) {
            addProductForm.addEventListener('submit', (e) => this.addProduct(e));
        }

        // Incident form
        const incidentForm = document.getElementById('incidentForm');
        if (incidentForm) {
            incidentForm.addEventListener('submit', (e) => this.reportIncident(e));
        }

        // Report form
        const reportForm = document.getElementById('reportForm');
        if (reportForm) {
            reportForm.addEventListener('submit', (e) => this.generateReport(e));
        }

        // Alert configuration form
        const alertConfigForm = document.getElementById('alertConfigForm');
        if (alertConfigForm) {
            alertConfigForm.addEventListener('submit', (e) => this.saveAlertConfig(e));
        }

        // Search and filters
        const searchInput = document.getElementById('searchProduct');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => this.filterProducts());
        }

        const filterCategory = document.getElementById('filterCategory');
        if (filterCategory) {
            filterCategory.addEventListener('change', (e) => this.filterProducts());
        }

        const filterStatus = document.getElementById('filterStatus');
        if (filterStatus) {
            filterStatus.addEventListener('change', (e) => this.filterProducts());
        }

        // Modal close
        const closeButtons = document.querySelectorAll('.close-modal');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => this.closeModal());
        });

        // Click outside modal to close
        window.addEventListener('click', (e) => {
            const modal = document.getElementById('editModal');
            if (e.target === modal) {
                this.closeModal();
            }
        });

        // Notification badge
        const notificationBadge = document.querySelector('.notification-badge');
        if (notificationBadge) {
            notificationBadge.addEventListener('click', () => this.showNotifications());
        }
    }

    switchTab(e) {
        e.preventDefault();
        
        // Remove active class from all tabs and contents
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });

        // Add active class to clicked tab
        e.target.classList.add('active');
        
        // Show corresponding content
        const tabName = e.target.dataset.tab;
        document.getElementById(tabName).classList.add('active');
        
        this.currentTab = tabName;
        
        // Load tab-specific data
        this.loadTabData(tabName);
    }

    loadTabData(tabName) {
        switch(tabName) {
            case 'dashboard':
                this.updateDashboardStats();
                break;
            case 'inventory':
                this.refreshProductsTable();
                break;
            case 'safety':
                this.updateSafetyInfo();
                break;
            case 'reports':
                this.generateCharts();
                break;
            case 'alerts':
                this.refreshAlertsList();
                break;
        }
    }

    // Product Management
    addProduct(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const product = {
            id: this.generateId(),
            name: formData.get('productName') || document.getElementById('productName').value,
            chemicalFormula: document.getElementById('chemicalFormula').value,
            category: document.getElementById('category').value,
            quantity: document.getElementById('quantity').value,
            unit: document.getElementById('unit').value,
            location: document.getElementById('location').value,
            minStock: document.getElementById('minStock').value,
            maxStock: document.getElementById('maxStock').value,
            expiryDate: document.getElementById('expiryDate').value,
            casNumber: document.getElementById('casNumber').value,
            observations: document.getElementById('observations').value,
            status: this.calculateProductStatus(document.getElementById('quantity').value, 
                                               document.getElementById('minStock').value,
                                               document.getElementById('expiryDate').value),
            createdAt: new Date().toISOString()
        };

        this.products.push(product);
        this.saveToStorage();
        this.refreshProductsTable();
        this.updateDashboardStats();
        
        e.target.reset();
        this.showNotification('Producto agregado exitosamente', 'success');
    }

    editProduct(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const modal = document.getElementById('editModal');
        const modalBody = modal.querySelector('.modal-body');
        
        modalBody.innerHTML = this.createEditProductForm(product);
        modal.classList.add('active');

        // Bind form events
        const editForm = modalBody.querySelector('#editProductForm');
        editForm.addEventListener('submit', (e) => this.updateProduct(e, productId));
    }

    createEditProductForm(product) {
        return `
            <form id="editProductForm">
                <div class="form-grid">
                    <div class="form-group">
                        <label>Nombre del Producto</label>
                        <input type="text" name="productName" value="${product.name}" required>
                    </div>
                    <div class="form-group">
                        <label>Fórmula Química</label>
                        <input type="text" name="chemicalFormula" value="${product.chemicalFormula}">
                    </div>
                    <div class="form-group">
                        <label>Categoría</label>
                        <select name="category" required>
                            <option value="acid" ${product.category === 'acid' ? 'selected' : ''}>Ácido</option>
                            <option value="base" ${product.category === 'base' ? 'selected' : ''}>Base</option>
                            <option value="oxidant" ${product.category === 'oxidant' ? 'selected' : ''}>Oxidante</option>
                            <option value="flammable" ${product.category === 'flammable' ? 'selected' : ''}>Inflamable</option>
                            <option value="toxic" ${product.category === 'toxic' ? 'selected' : ''}>Tóxico</option>
                            <option value="corrosive" ${product.category === 'corrosive' ? 'selected' : ''}>Corrosivo</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Cantidad</label>
                        <input type="number" name="quantity" value="${product.quantity}" min="0" required>
                    </div>
                    <div class="form-group">
                        <label>Unidad</label>
                        <select name="unit" required>
                            <option value="kg" ${product.unit === 'kg' ? 'selected' : ''}>Kilogramos</option>
                            <option value="l" ${product.unit === 'l' ? 'selected' : ''}>Litros</option>
                            <option value="g" ${product.unit === 'g' ? 'selected' : ''}>Gramos</option>
                            <option value="ml" ${product.unit === 'ml' ? 'selected' : ''}>Mililitros</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Ubicación</label>
                        <input type="text" name="location" value="${product.location}">
                    </div>
                    <div class="form-group">
                        <label>Stock Mínimo</label>
                        <input type="number" name="minStock" value="${product.minStock}" min="0">
                    </div>
                    <div class="form-group">
                        <label>Stock Máximo</label>
                        <input type="number" name="maxStock" value="${product.maxStock}" min="0">
                    </div>
                    <div class="form-group">
                        <label>Fecha de Vencimiento</label>
                        <input type="date" name="expiryDate" value="${product.expiryDate}">
                    </div>
                    <div class="form-group">
                        <label>Número CAS</label>
                        <input type="text" name="casNumber" value="${product.casNumber}">
                    </div>
                </div>
                <div class="form-group">
                    <label>Observaciones</label>
                    <textarea name="observations" rows="3">${product.observations}</textarea>
                </div>
                <div class="btn-group">
                    <button type="submit" class="btn btn-primary">Guardar Cambios</button>
                    <button type="button" class="btn" onclick="dashboard.closeModal()">Cancelar</button>
                </div>
            </form>
        `;
    }

    updateProduct(e, productId) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const productIndex = this.products.findIndex(p => p.id === productId);
        
        if (productIndex !== -1) {
            this.products[productIndex] = {
                ...this.products[productIndex],
                name: formData.get('productName'),
                chemicalFormula: formData.get('chemicalFormula'),
                category: formData.get('category'),
                quantity: formData.get('quantity'),
                unit: formData.get('unit'),
                location: formData.get('location'),
                minStock: formData.get('minStock'),
                maxStock: formData.get('maxStock'),
                expiryDate: formData.get('expiryDate'),
                casNumber: formData.get('casNumber'),
                observations: formData.get('observations'),
                status: this.calculateProductStatus(formData.get('quantity'), 
                                                   formData.get('minStock'),
                                                   formData.get('expiryDate')),
                updatedAt: new Date().toISOString()
            };

            this.saveToStorage();
            this.refreshProductsTable();
            this.updateDashboardStats();
            this.closeModal();
            this.showNotification('Producto actualizado exitosamente', 'success');
        }
    }

    deleteProduct(productId) {
        if (confirm('¿Está seguro de que desea eliminar este producto?')) {
            this.products = this.products.filter(p => p.id !== productId);
            this.saveToStorage();
            this.refreshProductsTable();
            this.updateDashboardStats();
            this.showNotification('Producto eliminado exitosamente', 'success');
        }
    }

    calculateProductStatus(quantity, minStock, expiryDate) {
        const qty = parseFloat(quantity);
        const min = parseFloat(minStock);
        
        if (expiryDate) {
            const today = new Date();
            const expiry = new Date(expiryDate);
            const daysToExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
            
            if (daysToExpiry < 0) return 'expired';
            if (daysToExpiry <= 30) return 'warning';
        }
        
        if (qty <= 0) return 'out-stock';
        if (min && qty <= min) return 'low-stock';
        
        return 'in-stock';
    }

    refreshProductsTable() {
        const tbody = document.querySelector('#productsTable tbody');
        if (!tbody) return;

        const filteredProducts = this.getFilteredProducts();
        
        tbody.innerHTML = filteredProducts.map(product => `
            <tr>
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.chemicalFormula || '-'}</td>
                <td>${this.getCategoryBadge(product.category)}</td>
                <td>${product.quantity} ${product.unit}</td>
                <td>${product.location || '-'}</td>
                <td>${product.expiryDate || '-'}</td>
                <td>${this.getStatusBadge(product.status)}</td>
                <td>
                    <div class="table-actions">
                        <button class="btn btn-small btn-primary" onclick="dashboard.editProduct('${product.id}')">
                            <i class="fas fa-edit"></i> Editar
                        </button>
                        <button class="btn btn-small btn-danger" onclick="dashboard.deleteProduct('${product.id}')">
                            <i class="fas fa-trash"></i> Eliminar
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    getFilteredProducts() {
        const searchTerm = document.getElementById('searchProduct')?.value.toLowerCase() || '';
        const categoryFilter = document.getElementById('filterCategory')?.value || '';
        const statusFilter = document.getElementById('filterStatus')?.value || '';

        return this.products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                                 (product.chemicalFormula && product.chemicalFormula.toLowerCase().includes(searchTerm));
            const matchesCategory = !categoryFilter || product.category === categoryFilter;
            const matchesStatus = !statusFilter || product.status === statusFilter;

            return matchesSearch && matchesCategory && matchesStatus;
        });
    }

    filterProducts() {
        this.refreshProductsTable();
    }

    getCategoryBadge(category) {
        const badges = {
            acid: '<span class="chemical-category category-acid">Ácido</span>',
            base: '<span class="chemical-category category-base">Base</span>',
            oxidant: '<span class="chemical-category category-oxidant">Oxidante</span>',
            flammable: '<span class="chemical-category category-flammable">Inflamable</span>',
            toxic: '<span class="chemical-category category-toxic">Tóxico</span>',
            corrosive: '<span class="chemical-category category-corrosive">Corrosivo</span>'
        };
        return badges[category] || category;
    }

    getStatusBadge(status) {
        const badges = {
            'in-stock': '<span class="status-badge status-in-stock">En Stock</span>',
            'low-stock': '<span class="status-badge status-low-stock">Stock Bajo</span>',
            'out-stock': '<span class="status-badge status-out-stock">Sin Stock</span>',
            'expired': '<span class="status-badge status-expired">Vencido</span>'
        };
        return badges[status] || status;
    }

    // Incident Management
    reportIncident(e) {
        e.preventDefault();
        
        const incident = {
            id: this.generateId(),
            date: document.getElementById('incidentDate').value,
            type: document.getElementById('incidentType').value,
            severity: document.getElementById('severity').value,
            description: document.getElementById('incidentDescription').value,
            reportedBy: 'Admin', // This would come from user session
            status: 'open',
            createdAt: new Date().toISOString()
        };

        this.incidents.push(incident);
        this.saveToStorage();
        
        e.target.reset();
        this.showNotification('Incidente reportado exitosamente', 'warning');
        
        // Create emergency alert if severity is high or critical
        if (incident.severity === 'high' || incident.severity === 'critical') {
            this.createEmergencyAlert(incident);
        }
    }

    // Report Generation
    generateReport(e) {
        e.preventDefault();
        
        const reportType = document.getElementById('reportType').value;
        const format = document.getElementById('reportFormat').value;
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;

        // Generate report based on type
        const reportData = this.generateReportData(reportType, startDate, endDate);
        
        // Download report
        this.downloadReport(reportData, reportType, format);
        
        this.showNotification('Reporte generado exitosamente', 'success');
    }

    generateReportData(type, startDate, endDate) {
        const start = startDate ? new Date(startDate) : new Date(0);
        const end = endDate ? new Date(endDate) : new Date();

        switch(type) {
            case 'inventory':
                return {
                    title: 'Reporte de Inventario',
                    data: this.products,
                    generatedAt: new Date().toISOString()
                };
            case 'expiry':
                return {
                    title: 'Reporte de Productos por Vencer',
                    data: this.products.filter(p => {
                        if (!p.expiryDate) return false;
                        const expiry = new Date(p.expiryDate);
                        return expiry >= start && expiry <= end && expiry <= new Date(Date.now() + 90 * 24 * 60 * 60 * 1000);
                    }),
                    generatedAt: new Date().toISOString()
                };
            case 'low-stock':
                return {
                    title: 'Reporte de Stock Bajo',
                    data: this.products.filter(p => p.status === 'low-stock'),
                    generatedAt: new Date().toISOString()
                };
            case 'movements':
                return {
                    title: 'Reporte de Movimientos',
                    data: this.getRecentMovements(startDate, endDate),
                    generatedAt: new Date().toISOString()
                };
            case 'incidents':
                return {
                    title: 'Reporte de Incidentes',
                    data: this.incidents.filter(i => {
                        const incidentDate = new Date(i.createdAt);
                        return incidentDate >= start && incidentDate <= end;
                    }),
                    generatedAt: new Date().toISOString()
                };
            default:
                return { title: 'Reporte', data: [], generatedAt: new Date().toISOString() };
        }
    }

    downloadReport(data, type, format) {
        // This would connect to a backend service to generate actual files
        // For now, we'll create a simple CSV export
        if (format === 'csv') {
            const csv = this.convertToCSV(data.data);
            this.downloadFile(csv, `reporte_${type}_${Date.now()}.csv`, 'text/csv');
        } else if (format === 'pdf') {
            // PDF generation would require a library like jsPDF
            this.showNotification('Generación de PDF requiere configuración adicional', 'info');
        } else if (format === 'excel') {
            // Excel generation would require a library like SheetJS
            this.showNotification('Generación de Excel requiere configuración adicional', 'info');
        }
    }

    convertToCSV(data) {
        if (!data || data.length === 0) return '';
        
        const headers = Object.keys(data[0]);
        const csvRows = [
            headers.join(','),
            ...data.map(row => headers.map(header => row[header]).join(','))
        ];
        
        return csvRows.join('\n');
    }

    downloadFile(content, filename, contentType) {
        const blob = new Blob([content], { type: contentType });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }

    // Dashboard Statistics
    updateDashboardStats() {
        const totalProducts = this.products.length;
        const inStock = this.products.filter(p => p.status === 'in-stock').length;
        const lowStock = this.products.filter(p => p.status === 'low-stock').length;
        const expired = this.products.filter(p => p.status === 'expired').length;

        // Update stat cards
        const statCards = document.querySelectorAll('.stat-number');
        if (statCards.length >= 4) {
            statCards[0].textContent = totalProducts;
            statCards[1].textContent = inStock;
            statCards[2].textContent = lowStock;
            statCards[3].textContent = expired;
        }

        // Update notification badge
        const notificationCount = document.querySelector('.notification-count');
        if (notificationCount) {
            const totalAlerts = this.alerts.filter(a => a.status === 'active').length;
            notificationCount.textContent = totalAlerts;
        }
    }

    // Alert Management
    saveAlertConfig(e) {
        e.preventDefault();
        
        const config = {
            type: document.getElementById('alertType').value,
            threshold: document.getElementById('alertThreshold').value,
            email: document.getElementById('notificationEmail').value,
            frequency: document.getElementById('alertFrequency').value,
            createdAt: new Date().toISOString()
        };

        // Save configuration (would normally go to backend)
        localStorage.setItem('alertConfig', JSON.stringify(config));
        
        this.showNotification('Configuración de alertas guardada', 'success');
    }

    createEmergencyAlert(incident) {
        const alert = {
            id: this.generateId(),
            type: 'emergency',
            title: `Emergencia: ${incident.type}`,
            description: incident.description,
            severity: incident.severity,
            status: 'active',
            createdAt: new Date().toISOString()
        };

        this.alerts.push(alert);
        this.saveToStorage();
        
        // Show immediate notification
        this.showNotification(alert.title, 'danger');
    }

    refreshAlertsList() {
        // Update alerts display
        // This would update the alerts table in the alerts tab
    }

    // Storage Management
    saveToStorage() {
        localStorage.setItem('chemicalProducts', JSON.stringify(this.products));
        localStorage.setItem('chemicalIncidents', JSON.stringify(this.incidents));
        localStorage.setItem('chemicalAlerts', JSON.stringify(this.alerts));
    }

    loadFromStorage() {
        const products = localStorage.getItem('chemicalProducts');
        const incidents = localStorage.getItem('chemicalIncidents');
        const alerts = localStorage.getItem('chemicalAlerts');

        if (products) this.products = JSON.parse(products);
        if (incidents) this.incidents = JSON.parse(incidents);
        if (alerts) this.alerts = JSON.parse(alerts);
    }

    loadData() {
        // Load initial data
        this.updateDashboardStats();
        
        // Check for expiring products and create alerts
        this.checkExpiringProducts();
        
        // Start periodic checks
        this.startPeriodicChecks();
    }

    checkExpiringProducts() {
        const today = new Date();
        const thirtyDaysFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

        this.products.forEach(product => {
            if (product.expiryDate) {
                const expiryDate = new Date(product.expiryDate);
                if (expiryDate <= thirtyDaysFromNow && expiryDate > today) {
                    // Create alert for expiring product
                    const existingAlert = this.alerts.find(a => 
                        a.productId === product.id && a.type === 'expiry'
                    );
                    
                    if (!existingAlert) {
                        this.createExpiryAlert(product);
                    }
                }
            }
        });
    }

    createExpiryAlert(product) {
        const alert = {
            id: this.generateId(),
            type: 'expiry',
            productId: product.id,
            title: `Producto por vencer: ${product.name}`,
            description: `El producto ${product.name} vencerá el ${product.expiryDate}`,
            severity: 'warning',
            status: 'active',
            createdAt: new Date().toISOString()
        };

        this.alerts.push(alert);
        this.saveToStorage();
    }

    startPeriodicChecks() {
        // Check for expiring products every hour
        setInterval(() => {
            this.checkExpiringProducts();
            this.updateDashboardStats();
        }, 60 * 60 * 1000); // 1 hour
    }

    // UI Utilities
    closeModal() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} notification-toast`;
        notification.innerHTML = `
            <i class="fas fa-${this.getNotificationIcon(type)}"></i>
            <span>${message}</span>
        `;

        // Add styles for toast notification
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.zIndex = '9999';
        notification.style.minWidth = '300px';
        notification.style.animation = 'slideIn 0.3s ease';

        document.body.appendChild(notification);

        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 5000);
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            danger: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    showNotifications() {
        // Show all active notifications in a modal or dropdown
        const activeAlerts = this.alerts.filter(a => a.status === 'active');
        
        if (activeAlerts.length === 0) {
            this.showNotification('No hay alertas activas', 'info');
            return;
        }

        // Create notifications list
        let notificationsHTML = '<h4>Alertas Activas</h4><ul>';
        activeAlerts.forEach(alert => {
            notificationsHTML += `<li><strong>${alert.title}:</strong> ${alert.description}</li>`;
        });
        notificationsHTML += '</ul>';

        // Show in modal (implementation would go here)
        console.log(notificationsHTML);
    }

    // Chart Generation (placeholder implementations)
    generateCharts() {
        // This would implement chart generation using a library like Chart.js
        // For now, we'll just log the action
        console.log('Generating charts for reports...');
    }

    // Utility Functions
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    getRecentMovements(startDate, endDate) {
        // This would track product movements (in/out)
        // For now, return empty array
        return [];
    }

    updateSafetyInfo() {
        // Update safety information and contacts
        console.log('Updating safety information...');
    }
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize dashboard when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new ChemicalWarehouseDashboard();
});

// Add sample data for demonstration
const sampleProducts = [
    {
        id: '001',
        name: 'Ácido Sulfúrico',
        chemicalFormula: 'H₂SO₄',
        category: 'acid',
        quantity: '50',
        unit: 'kg',
        location: 'Almacén A, Estante 1',
        minStock: '10',
        maxStock: '100',
        expiryDate: '2024-12-31',
        casNumber: '7664-93-9',
        observations: 'Ácido concentrado, manejar con cuidado',
        status: 'in-stock',
        createdAt: new Date().toISOString()
    },
    {
        id: '002',
        name: 'Hidróxido de Sodio',
        chemicalFormula: 'NaOH',
        category: 'base',
        quantity: '5',
        unit: 'kg',
        location: 'Almacén B, Estante 2',
        minStock: '10',
        maxStock: '50',
        expiryDate: '2024-03-15',
        casNumber: '1310-73-2',
        observations: 'Base fuerte, almacenar en lugar seco',
        status: 'low-stock',
        createdAt: new Date().toISOString()
    },
    {
        id: '003',
        name: 'Etanol',
        chemicalFormula: 'C₂H₅OH',
        category: 'flammable',
        quantity: '25',
        unit: 'L',
        location: 'Almacén C, Estante 3',
        minStock: '5',
        maxStock: '100',
        expiryDate: '2025-06-30',
        casNumber: '64-17-5',
        observations: 'Inflamable, mantener lejos de fuentes de calor',
        status: 'in-stock',
        createdAt: new Date().toISOString()
    }
];

// Load sample data if no data exists
if (!localStorage.getItem('chemicalProducts')) {
    localStorage.setItem('chemicalProducts', JSON.stringify(sampleProducts));
}