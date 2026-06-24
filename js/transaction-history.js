// ==================== TRANSACTION HISTORY PAGE LOGIC ====================

class TransactionHistoryManager {
    constructor() {
        this.currentPage = 0;
        this.itemsPerPage = 10;
        this.filteredTransactions = [];
        this.currentFilters = {
            type: 'all',
            mode: 'all'
        };
        this.deleteTargetId = null;

        this.initializeEventListeners();
        this.loadTransactions();
    }

    initializeEventListeners() {
        // Back button
        const backBtn = document.getElementById('backBtn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                window.location.href = '../index.html';
            });
        }

        // Filter controls
        const filterType = document.getElementById('filterType');
        const filterMode = document.getElementById('filterMode');
        if (filterType) {
            filterType.addEventListener('change', () => this.applyFilters());
        }
        if (filterMode) {
            filterMode.addEventListener('change', () => this.applyFilters());
        }

        // Clear filters
        const clearFiltersBtn = document.getElementById('clearFiltersBtn');
        if (clearFiltersBtn) {
            clearFiltersBtn.addEventListener('click', () => this.clearFilters());
        }

        // Load more button
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => this.loadMoreTransactions());
        }

        // Delete modal
        const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
        const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
        if (cancelDeleteBtn) {
            cancelDeleteBtn.addEventListener('click', () => this.closeDeleteModal());
        }
        if (confirmDeleteBtn) {
            confirmDeleteBtn.addEventListener('click', () => this.confirmDelete());
        }

        // Close delete modal on outside click
        const deleteModal = document.getElementById('deleteModal');
        if (deleteModal) {
            deleteModal.addEventListener('click', (e) => {
                if (e.target === deleteModal) {
                    this.closeDeleteModal();
                }
            });
        }
    }

    loadTransactions() {
        LoadingManager.show();

        setTimeout(() => {
            const transactions = TransactionStorage.getAllTransactions();
            
            // Sort by newest first
            transactions.sort((a, b) => b.timestamp - a.timestamp);

            this.filteredTransactions = transactions;
            this.currentPage = 0;

            if (transactions.length === 0) {
                this.showEmptyState();
            } else {
                this.renderTransactions();
                this.updatePaginationControls();
            }

            LoadingManager.hide();
        }, 300);
    }

    applyFilters() {
        const filterType = document.getElementById('filterType').value;
        const filterMode = document.getElementById('filterMode').value;

        this.currentFilters = { type: filterType, mode: filterMode };

        let transactions = TransactionStorage.getAllTransactions();
        transactions.sort((a, b) => b.timestamp - a.timestamp);

        if (filterType !== 'all') {
            transactions = transactions.filter(t => t.type === filterType);
        }

        if (filterMode !== 'all') {
            transactions = transactions.filter(t => t.mode === filterMode);
        }

        this.filteredTransactions = transactions;
        this.currentPage = 0;

        if (transactions.length === 0) {
            this.showEmptyState();
        } else {
            document.getElementById('emptyState').style.display = 'none';
            this.renderTransactions();
            this.updatePaginationControls();
        }
    }

    clearFilters() {
        document.getElementById('filterType').value = 'all';
        document.getElementById('filterMode').value = 'all';
        this.applyFilters();
        NotificationManager.showInfo('Filters cleared');
    }

    renderTransactions() {
        const tbody = document.getElementById('transactionTableBody');
        if (!tbody) return;

        const startIndex = this.currentPage * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const pageTransactions = this.filteredTransactions.slice(0, endIndex);

        tbody.innerHTML = '';

        if (pageTransactions.length === 0) {
            tbody.innerHTML = '<tr class="empty-row"><td colspan="6" class="empty-message">No transactions found matching your filters.</td></tr>';
            return;
        }

        pageTransactions.forEach(transaction => {
            const row = this.createTransactionRow(transaction);
            tbody.appendChild(row);
        });
    }

    createTransactionRow(transaction) {
        const tr = document.createElement('tr');
        
        const dateTime = new Date(transaction.datetime);
        const formattedDate = this.formatDateTime(dateTime);
        
        const typeClass = transaction.type === 'income' ? 'income-type' : 'expense-type';
        const typeText = transaction.type === 'income' ? '+ Income' : '- Expense';
        
        const amountDisplay = transaction.type === 'income' 
            ? `+₱${parseFloat(transaction.amount).toFixed(2)}`
            : `-₱${parseFloat(transaction.amount).toFixed(2)}`;

        const modeBadge = transaction.mode === 'cash' ? 'Physical Cash' : 'GCash';

        tr.innerHTML = `
            <td>${formattedDate}</td>
            <td>${this.escapeHtml(transaction.description)}</td>
            <td class="${typeClass}"><strong>${amountDisplay}</strong></td>
            <td><span class="mode-badge">${modeBadge}</span></td>
            <td><span class="transaction-type ${typeClass}">${typeText}</span></td>
            <td class="action-buttons">
                <button class="btn-delete-transaction" aria-label="Delete transaction" data-id="${transaction.id}">🗑️ Delete</button>
            </td>
        `;

        // Add delete click handler
        tr.querySelector('.btn-delete-transaction').addEventListener('click', (e) => {
            e.preventDefault();
            this.deleteTargetId = transaction.id;
            this.openDeleteModal(transaction);
        });

        return tr;
    }

    formatDateTime(date) {
        const options = {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        };
        return date.toLocaleString('en-US', options);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    openDeleteModal(transaction) {
        const modal = document.getElementById('deleteModal');
        if (modal) {
            modal.classList.add('show');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }
    }

    closeDeleteModal() {
        const modal = document.getElementById('deleteModal');
        if (modal) {
            modal.classList.remove('show');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = 'auto';
        }
        this.deleteTargetId = null;
    }

    confirmDelete() {
        if (!this.deleteTargetId) return;

        LoadingManager.show();

        setTimeout(() => {
            try {
                TransactionStorage.deleteTransaction(this.deleteTargetId);
                this.closeDeleteModal();
                LoadingManager.hide();
                
                // Update balance
                BalanceManager.updateBalanceDisplay();
                
                // Reload transactions
                this.loadTransactions();
                
                NotificationManager.showSuccess('Transaction deleted successfully');
            } catch (error) {
                LoadingManager.hide();
                NotificationManager.showError('Failed to delete transaction');
                console.error('Delete error:', error);
            }
        }, 300);
    }

    loadMoreTransactions() {
        this.currentPage++;
        this.renderTransactions();
        this.updatePaginationControls();
    }

    updatePaginationControls() {
        const startIndex = (this.currentPage * this.itemsPerPage) + 1;
        const endIndex = Math.min((this.currentPage + 1) * this.itemsPerPage, this.filteredTransactions.length);
        const total = this.filteredTransactions.length;

        const countElement = document.getElementById('transactionCount');
        if (countElement) {
            countElement.textContent = `Showing ${startIndex}-${endIndex} of ${total} transactions`;
        }

        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (loadMoreBtn) {
            if (endIndex >= total) {
                loadMoreBtn.disabled = true;
                loadMoreBtn.textContent = 'All transactions loaded';
            } else {
                loadMoreBtn.disabled = false;
                loadMoreBtn.textContent = `Load More (${Math.min(20, total - endIndex)})`;
            }
        }
    }

    showEmptyState() {
        const tableContainer = document.querySelector('.table-responsive');
        const paginationControls = document.getElementById('paginationControls');
        const emptyState = document.getElementById('emptyState');

        if (tableContainer) tableContainer.style.display = 'none';
        if (paginationControls) paginationControls.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    new TransactionHistoryManager();
});
