# 📊 Data Format & Examples

## Data Storage Location

Money Tracker data is stored in your browser's **localStorage** under the key:
```
moneyTrackerTransactions
```

## How to Access Your Data

### Step 1: Open Browser Developer Tools
- Press `F12` or `Ctrl+Shift+I` (Windows) / `Cmd+Option+I` (Mac)
- Go to the "Console" or "Application" tab

### Step 2: View Your Data
In the Console, type:
```javascript
JSON.parse(localStorage.getItem('moneyTrackerTransactions'))
```

This will display all your transactions as a pretty-printed array.

### Step 3: Export Your Data
Copy all transactions:
```javascript
copy(localStorage.getItem('moneyTrackerTransactions'))
```

Then paste in a text file and save with `.json` extension.

## Transaction Object Structure

Each transaction has this format:

```json
{
  "id": 1703068800000,
  "timestamp": 1703068800000,
  "type": "income",
  "amount": 5000.00,
  "description": "Monthly Salary",
  "mode": "cash",
  "datetime": "2023-12-20T10:00"
}
```

### Field Definitions

| Field | Type | Example | Description |
|-------|------|---------|-------------|
| `id` | number | 1703068800000 | Unique transaction ID (timestamp) |
| `timestamp` | number | 1703068800000 | Unix timestamp in milliseconds |
| `type` | string | "income" or "expense" | Transaction type |
| `amount` | number | 5000.00 | Amount in Philippine Pesos |
| `description` | string | "Monthly Salary" | Transaction description |
| `mode` | string | "cash" or "gcash" | Payment method |
| `datetime` | string | "2023-12-20T10:00" | ISO datetime format |

## Example Data

### Full Transaction Array (Multiple Transactions)

```json
[
  {
    "id": 1703068800000,
    "timestamp": 1703068800000,
    "type": "income",
    "amount": 15000,
    "description": "Monthly Salary",
    "mode": "cash",
    "datetime": "2023-12-20T09:00"
  },
  {
    "id": 1703069000000,
    "timestamp": 1703069000000,
    "type": "expense",
    "amount": 5500.50,
    "description": "Rent Payment",
    "mode": "gcash",
    "datetime": "2023-12-20T10:30"
  },
  {
    "id": 1703069200000,
    "timestamp": 1703069200000,
    "type": "expense",
    "amount": 1200.75,
    "description": "Grocery Shopping",
    "mode": "cash",
    "datetime": "2023-12-20T11:45"
  },
  {
    "id": 1703069400000,
    "timestamp": 1703069400000,
    "type": "income",
    "amount": 3000,
    "description": "Freelance Project",
    "mode": "gcash",
    "datetime": "2023-12-20T14:00"
  },
  {
    "id": 1703069600000,
    "timestamp": 1703069600000,
    "type": "expense",
    "amount": 450,
    "description": "Lunch at Jollibee",
    "mode": "cash",
    "datetime": "2023-12-20T12:15"
  }
]
```

## Data Calculations

### Balance Calculation
```
Balance = (Sum of all income) - (Sum of all expenses)
Minimum balance = ₱0 (cannot go negative)
```

**Example with above data:**
```
Income: 15000 + 3000 = ₱18,000
Expenses: 5500.50 + 1200.75 + 450 = ₱7,151.25
Balance: 18000 - 7151.25 = ₱10,848.75
```

### Statistics Calculation
```
Total Income = Sum of all transactions where type = "income"
Total Expenses = Sum of all transactions where type = "expense"
Net Balance = Total Income - Total Expenses
```

## Importing/Restoring Data

### Backup Your Data
1. Open Developer Console (F12)
2. Run this command:
   ```javascript
   copy(localStorage.getItem('moneyTrackerTransactions'))
   ```
3. Save to a file as backup

### Restore from Backup
1. Copy your backup JSON data
2. Open Developer Console
3. Run:
   ```javascript
   localStorage.setItem('moneyTrackerTransactions', 'YOUR_BACKUP_JSON_HERE')
   ```
4. Refresh the page

### Transfer to Another Device
1. Export data from Device A (see backup steps)
2. Import data on Device B (see restore steps)
3. Your data is now on both devices

## Sample Data for Testing

Copy and paste this into console to add sample transactions:

```javascript
const sampleData = [
  {"id": 1, "timestamp": 1, "type": "income", "amount": 25000, "description": "Salary", "mode": "cash", "datetime": "2024-06-01T09:00"},
  {"id": 2, "timestamp": 2, "type": "expense", "amount": 10000, "description": "Rent", "mode": "gcash", "datetime": "2024-06-01T10:00"},
  {"id": 3, "timestamp": 3, "type": "income", "amount": 5000, "description": "Bonus", "mode": "gcash", "datetime": "2024-06-05T14:30"},
  {"id": 4, "timestamp": 4, "type": "expense", "amount": 2500, "description": "Groceries", "mode": "cash", "datetime": "2024-06-05T16:00"},
  {"id": 5, "timestamp": 5, "type": "expense", "amount": 1200, "description": "Utilities", "mode": "gcash", "datetime": "2024-06-10T11:00"}
];
localStorage.setItem('moneyTrackerTransactions', JSON.stringify(sampleData));
location.reload();
```

## Data Storage Limits

| Browser | Storage Limit |
|---------|---------------|
| Chrome | 10 MB |
| Firefox | 10 MB |
| Safari | 5 MB |
| Edge | 10 MB |
| Mobile Safari | 5 MB |

**Note:** 10 MB can store approximately 100,000+ transactions

## Privacy & Data Protection

- ✅ All data stored locally
- ✅ No data sent to servers
- ✅ No tracking or analytics
- ✅ No third-party access
- ✅ Encrypted by browser
- ✅ Only accessible from this app

## Data Deletion

### Clear All Data
```javascript
localStorage.removeItem('moneyTrackerTransactions');
location.reload();
```

### Clear Everything
```javascript
localStorage.clear();
location.reload();
```

### Clear Browser Cache
- Chrome: Settings → Privacy → Clear browsing data
- Firefox: Preferences → Privacy → Clear Data
- Safari: Preferences → Privacy → Manage Website Data
- Edge: Settings → Privacy → Clear browsing data

**Warning:** Clearing cache will delete your transaction data!

## Troubleshooting

### Data Disappeared
1. Check if cookies/cache were cleared
2. Check if using private/incognito mode
3. Export any remaining data

### Storage Full
1. Delete old transactions
2. Check for duplicate data
3. Clear browser cache (backup first!)

### Import Not Working
1. Verify JSON format is valid
2. Check console for errors
3. Ensure data isn't corrupted

## JSON Format Validation

Valid transaction JSON must have:
- ✅ Valid JSON syntax (use [jsonlint.com](https://jsonlint.com) to validate)
- ✅ All required fields present
- ✅ Correct data types
- ✅ Proper date format (ISO 8601)

## Data Visualization

### Summary
```
Total Income:   ₱28,000.00
Total Expenses: ₱13,700.75
Current Balance: ₱14,299.25

Income Transactions:  2
Expense Transactions: 3
```

### Transaction Distribution
```
By Mode:
  Physical Cash: 3 transactions
  GCash: 2 transactions

By Type:
  Income: 2 transactions
  Expense: 3 transactions
```

## Advanced: Custom Scripts

### Export as CSV
```javascript
function exportAsCSV() {
  const data = JSON.parse(localStorage.getItem('moneyTrackerTransactions'));
  const csv = data.map(t => 
    `${t.datetime},${t.type},${t.description},${t.amount},${t.mode}`
  ).join('\n');
  console.log(csv);
}
exportAsCSV();
```

### Find High Expenses
```javascript
const data = JSON.parse(localStorage.getItem('moneyTrackerTransactions'));
const highExpenses = data.filter(t => t.type === 'expense' && t.amount > 5000);
console.log(highExpenses);
```

### Monthly Summary
```javascript
const data = JSON.parse(localStorage.getItem('moneyTrackerTransactions'));
const byMonth = {};
data.forEach(t => {
  const month = t.datetime.substring(0, 7);
  if (!byMonth[month]) byMonth[month] = {income: 0, expense: 0};
  if (t.type === 'income') byMonth[month].income += t.amount;
  else byMonth[month].expense += t.amount;
});
console.table(byMonth);
```

---

For more details, see **README.md**
