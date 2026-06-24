// ==================== CONSTANTS & CONFIGURATION ====================
const STORAGE_KEY = 'moneyTrackerTransactions';
const NOTIFICATION_DURATION = 3000;
const TRANSACTIONS_PER_PAGE = 10;

// ==================== STORAGE MANAGEMENT ====================
class TransactionStorage {
    static getAllTransactions() {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    }

    static saveTransactions(transactions) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    }

    static addTransaction(transaction) {
        const transactions = this.getAllTransactions();
        transaction.id = Date.now();
        transaction.timestamp = new Date(transaction.datetime).getTime();
        transactions.push(transaction);
        this.saveTransactions(transactions);
        return transaction;
    }

    static deleteTransaction(id) {
        let transactions = this.getAllTransactions();
        transactions = transactions.filter(t => t.id !== id);
        this.saveTransactions(transactions);
    }

    static getTransactionById(id) {
        const transactions = this.getAllTransactions();
        return transactions.find(t => t.id === id);
    }
}

// ==================== BALANCE MANAGEMENT ====================
class BalanceManager {
    static calculateBalance() {
        const transactions = TransactionStorage.getAllTransactions();
        let balance = 0;

        transactions.forEach(transaction => {
            const amount = parseFloat(transaction.amount);
            if (transaction.type === 'income') {
                balance += amount;
            } else if (transaction.type === 'expense') {
                balance -= amount;
            }
        });

        return Math.max(0, balance); // Balance can't go below 0
    }

    static calculateTotals() {
        const transactions = TransactionStorage.getAllTransactions();
        let totalIncome = 0;
        let totalExpense = 0;

        transactions.forEach(transaction => {
            const amount = parseFloat(transaction.amount);
            if (transaction.type === 'income') {
                totalIncome += amount;
            } else if (transaction.type === 'expense') {
                totalExpense += amount;
            }
        });

        return { totalIncome, totalExpense };
    }

    static updateBalanceDisplay() {
        const balance = this.calculateBalance();
        const balanceElement = document.getElementById('balanceAmount');
        if (balanceElement) {
            balanceElement.textContent = balance.toFixed(2);
        }

        const totals = this.calculateTotals();
        const totalIncomeElement = document.getElementById('totalIncome');
        const totalExpenseElement = document.getElementById('totalExpense');

        if (totalIncomeElement) {
            totalIncomeElement.textContent = `₱${totals.totalIncome.toFixed(2)}`;
        }
        if (totalExpenseElement) {
            totalExpenseElement.textContent = `₱${totals.totalExpense.toFixed(2)}`;
        }
    }
}

// ==================== FORM VALIDATION ====================
class FormValidator {
    static validateTransactionForm(formData) {
        const errors = {};

        if (!formData.amount || formData.amount <= 0) {
            errors.amount = 'Amount must be greater than 0';
        }

        if (!formData.description || formData.description.trim().length === 0) {
            errors.description = 'Description is required';
        }

        if (!formData.mode) {
            errors.mode = 'Please select a transaction mode';
        }

        if (!formData.datetime) {
            errors.datetime = 'Date and time are required';
        } else {
            const selectedDate = new Date(formData.datetime);
            if (selectedDate > new Date()) {
                errors.datetime = 'Cannot select a future date';
            }
        }

        return errors;
    }

    static displayErrors(errors) {
        // Clear all previous errors
        document.querySelectorAll('.error-message').forEach(el => {
            el.classList.remove('show');
        });

        // Display new errors
        Object.keys(errors).forEach(field => {
            const errorElement = document.getElementById(`${field}Error`);
            if (errorElement) {
                errorElement.textContent = errors[field];
                errorElement.classList.add('show');
            }
        });
    }

    static clearErrors() {
        document.querySelectorAll('.error-message').forEach(el => {
            el.classList.remove('show');
        });
    }
}

// ==================== NOTIFICATION SYSTEM ====================
class NotificationManager {
    static showNotification(message, type = 'success', duration = NOTIFICATION_DURATION) {
        const notification = document.getElementById('notification');
        if (!notification) return;

        notification.textContent = message;
        notification.className = `notification show ${type}`;

        setTimeout(() => {
            notification.classList.remove('show');
        }, duration);
    }

    static showSuccess(message) {
        this.showNotification(`✓ ${message}`, 'success');
    }

    static showError(message) {
        this.showNotification(`✗ ${message}`, 'error');
    }

    static showInfo(message) {
        this.showNotification(`ℹ ${message}`, 'info');
    }
}

// ==================== LOADING STATE ====================
class LoadingManager {
    static show() {
        const indicator = document.getElementById('loadingIndicator');
        if (indicator) {
            indicator.classList.add('show');
        }
    }

    static hide() {
        const indicator = document.getElementById('loadingIndicator');
        if (indicator) {
            indicator.classList.remove('show');
        }
    }
}

// ==================== MODAL MANAGEMENT ====================
class ModalManager {
    static openModal(modalId, type) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');

        // Store transaction type
        if (modalId === 'transactionModal') {
            modal.dataset.type = type;
            this.setupModalForType(type);
        }

        // Prevent body scroll
        document.body.style.overflow = 'hidden';
    }

    static closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');

        // Restore body scroll
        document.body.style.overflow = 'auto';
    }

    static setupModalForType(type) {
        const modal = document.getElementById('transactionModal');
        const title = modal.querySelector('#modalTitle');
        const form = document.getElementById('transactionForm');

        if (type === 'income') {
            title.textContent = 'Add Income';
            form.dataset.type = 'income';
        } else if (type === 'expense') {
            title.textContent = 'Add Expense';
            form.dataset.type = 'expense';
        }

        // Set default date/time to now
        const now = new Date();
        const isoString = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
        document.getElementById('transactionDate').value = isoString;
    }
}

// ==================== FORM HANDLING ====================
class FormHandler {
    static initializeEventListeners() {
        // Income button
        const addIncomeBtn = document.getElementById('addIncomeBtn');
        if (addIncomeBtn) {
            addIncomeBtn.addEventListener('click', () => {
                ModalManager.openModal('transactionModal', 'income');
            });
        }

        // Expense button
        const addExpenseBtn = document.getElementById('addExpenseBtn');
        if (addExpenseBtn) {
            addExpenseBtn.addEventListener('click', () => {
                ModalManager.openModal('transactionModal', 'expense');
            });
        }

        // Form submission
        const transactionForm = document.getElementById('transactionForm');
        if (transactionForm) {
            transactionForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Modal close button
        const closeModalBtn = document.getElementById('closeModalBtn');
        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', () => {
                ModalManager.closeModal('transactionModal');
            });
        }

        // Cancel button
        const cancelBtn = document.getElementById('cancelBtn');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                ModalManager.closeModal('transactionModal');
            });
        }

        // Close modal on outside click
        const modal = document.getElementById('transactionModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    ModalManager.closeModal('transactionModal');
                }
            });
        }

        // History button
        const viewHistoryBtn = document.getElementById('viewHistoryBtn');
        if (viewHistoryBtn) {
            viewHistoryBtn.addEventListener('click', () => {
                window.location.href = 'pages/transaction-history.html';
            });
        }
    }

    static handleFormSubmit(e) {
        e.preventDefault();
        FormValidator.clearErrors();

        const formData = {
            amount: parseFloat(document.getElementById('amount').value),
            description: document.getElementById('description').value,
            mode: document.getElementById('transactionMode').value,
            datetime: document.getElementById('transactionDate').value,
            type: document.getElementById('transactionForm').dataset.type
        };

        const errors = FormValidator.validateTransactionForm(formData);

        if (Object.keys(errors).length > 0) {
            FormValidator.displayErrors(errors);
            return;
        }

        LoadingManager.show();

        setTimeout(() => {
            try {
                const transaction = TransactionStorage.addTransaction(formData);
                
                LoadingManager.hide();
                ModalManager.closeModal('transactionModal');
                
                // Reset form
                document.getElementById('transactionForm').reset();
                FormValidator.clearErrors();

                // Update display
                BalanceManager.updateBalanceDisplay();

                // Show success notification
                const message = formData.type === 'income' 
                    ? `Income of ₱${formData.amount.toFixed(2)} added successfully!`
                    : `Expense of ₱${formData.amount.toFixed(2)} deducted successfully!`;
                NotificationManager.showSuccess(message);
            } catch (error) {
                LoadingManager.hide();
                NotificationManager.showError('Failed to save transaction. Please try again.');
                console.error('Transaction save error:', error);
            }
        }, 300);
    }
}

// ==================== INITIALIZATION ====================
function initializeApp() {
    // Initialize event listeners
    FormHandler.initializeEventListeners();

    // Update balance display
    BalanceManager.updateBalanceDisplay();

    // Show welcome message on first visit
    const hasVisited = localStorage.getItem('moneyTrackerVisited');
    if (!hasVisited) {
        localStorage.setItem('moneyTrackerVisited', 'true');
        NotificationManager.showInfo('Welcome to Money Tracker! Add your first transaction.');
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initializeApp);

// Export for use in transaction-history.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        TransactionStorage,
        BalanceManager,
        FormValidator,
        NotificationManager,
        LoadingManager,
        ModalManager
    };
}
