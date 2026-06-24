# 💰 Money Tracker App

A modern, comprehensive money tracker application built with vanilla HTML, CSS, and JavaScript. Track your income and expenses with an intuitive interface, responsive design, and local data persistence.

## ✨ Features

### Core Features
- **Balance Tracking**: Real-time balance display that updates with every transaction (cannot go below ₱0)
- **Income & Expense Management**: 
  - Add income transactions (green highlight)
  - Add expense transactions (red highlight)
  - Manual input for physical cash transactions
  - Integration-ready for GCash transactions
- **Transaction History**: 
  - View all transactions in a detailed table
  - Display latest 10 transactions initially, with pagination
  - Filter by transaction type (income/expense)
  - Filter by transaction mode (cash/GCash)
  - Delete transactions
- **Quick Statistics**: Display total income and total expenses at a glance
- **Dark Mode**: Professional dark theme for comfortable viewing

### Technical Features
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **PWA Support**: Can be installed as a standalone app on iOS and Windows
- **Local Storage**: All data saved locally on the device (no server required)
- **Accessibility**: 
  - Semantic HTML elements
  - ARIA labels and roles
  - Keyboard navigation support
  - High contrast mode support
  - Reduced motion support
- **Error Handling**: Form validation and error messages
- **Loading States**: Visual feedback during operations
- **Notifications**: Toast notifications for user feedback

### Bonus Features
- Quick action shortcuts
- Transaction count indicators
- Real-time balance updates
- Form validation with detailed error messages
- Modal dialogs for transactions

## 🚀 Getting Started

### Installation

1. **Extract Files**: Ensure all files are in the same directory:
   - `index.html` - Home page
   - `transaction-history.html` - History page
   - `styles.css` - Styling
   - `app.js` - Main application logic
   - `transaction-history.js` - History page logic
   - `manifest.json` - PWA manifest

2. **Open in Browser**: 
   - Simple approach: Double-click `index.html` to open in your default browser
   - Better approach: Use a local server (see below)

### Using a Local Server (Recommended)

For best results, run the app on a local server:

**Option 1: Using Python**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Option 2: Using Node.js (with http-server)**
```bash
npm install -g http-server
http-server
```

**Option 3: Using Live Server in VS Code**
- Install the "Live Server" extension
- Right-click `index.html` and select "Open with Live Server"

Then visit: `http://localhost:8000` (or the port shown in your terminal)

### Installing as a PWA

#### Windows Desktop
1. Open the app in Chrome/Edge
2. Click the install icon in the address bar (or press `Ctrl+Shift+M`)
3. Select "Install Money Tracker"
4. The app will be installed and available in Start Menu

#### iOS
1. Open the app in Safari
2. Tap the Share button
3. Select "Add to Home Screen"
4. Name the app and tap "Add"

## 📱 How to Use

### Homepage

1. **View Balance**: The top section displays your current total balance
2. **Add Income**:
   - Click the green "Add Income" button
   - Enter amount in Philippine Pesos (₱)
   - Provide a description (e.g., "Salary", "Freelance work")
   - Select transaction mode (Physical Cash or GCash)
   - Set date and time
   - Click "Add Transaction"

3. **Add Expense**:
   - Click the red "Add Expense" button
   - Follow the same process as income

4. **View History**:
   - Click the "Transaction History" button
   - See all transactions with filters and pagination

### Transaction History Page

1. **View Transactions**: See your latest 10 transactions in a table
2. **Filter Results**:
   - Filter by Type: All, Income, Expenses
   - Filter by Mode: All, Physical Cash, GCash
   - Click "Clear Filters" to reset
3. **Load More**: Click "Load More (20)" to see additional transactions
4. **Delete Transactions**: Click the delete button next to any transaction
5. **Return Home**: Click the back button to return to homepage

## 🎨 Design Features

### Dark Mode Theme
- Background: Dark gray (#1a1a1a)
- Text: White for primary, light gray for secondary
- Income: Bright green (#00ff00)
- Expenses: Red (#ff4444)

### Responsive Breakpoints
- Mobile: Up to 480px (optimized for phones)
- Tablet: 481px to 1023px
- Desktop: 1024px and up
- Large Desktop: 1440px and up

### Color Meanings
- **Green (Income)**: Money coming in - increases balance
- **Red (Expenses)**: Money going out - decreases balance
- **Dark gray**: Primary UI elements
- **Light gray**: Secondary text and disabled states

## 💾 Data Storage

All data is stored locally in your browser's localStorage:
- Stored key: `moneyTrackerTransactions`
- Format: JSON array of transaction objects
- Size limit: Typically 5-10MB depending on browser

### Transaction Object Structure
```json
{
  "id": 1234567890,
  "timestamp": 1234567890000,
  "type": "income",
  "amount": 5000.00,
  "description": "Salary",
  "mode": "cash",
  "datetime": "2024-06-24T10:30"
}
```

## 🔒 Privacy & Security

- **No Server**: All data stays on your device
- **No Tracking**: No analytics or tracking code
- **Local Only**: No data sent to external servers
- **Browser Storage**: Protected by browser security

## 🛠️ Troubleshooting

### App Not Loading
- Make sure all files are in the same directory
- Clear your browser cache (Ctrl+Shift+Delete)
- Try a different browser
- Run on a local server instead of opening the HTML file directly

### Data Not Saving
- Check if localStorage is enabled in your browser
- Try clearing browser cache and cookies
- Verify you're not in private/incognito mode
- Try a different browser

### PWA Installation Not Working
- Use a modern browser (Chrome, Edge, Safari 15+)
- The app must be served over HTTPS (or localhost)
- Enable PWA support in your browser settings

### Balance Showing Incorrectly
- Go to Transaction History and verify all transactions
- Delete any erroneous transactions
- The balance cannot go below ₱0

## 📋 Browser Compatibility

| Browser | Desktop | Mobile |
|---------|---------|--------|
| Chrome/Edge | ✓ | ✓ |
| Firefox | ✓ | ✓ |
| Safari | ✓ | ✓ (15+) |
| Opera | ✓ | ✓ |

## ♿ Accessibility Features

- **Semantic HTML**: Uses proper HTML5 elements
- **ARIA Labels**: Screen reader support
- **Keyboard Navigation**: Fully navigable with keyboard
- **Focus Indicators**: Clear focus states for all interactive elements
- **Color Contrast**: High contrast for readability
- **Reduced Motion**: Respects user's motion preferences
- **Error Messages**: Clear, actionable error messages

## � File Structure

```
Money Tracker/
├── index.html                 # Home page
├── manifest.json              # PWA configuration
├── service-worker.js          # PWA support & offline mode
├── css/
│   └── styles.css             # All styling (dark mode, responsive)
├── js/
│   ├── app.js                 # Main app logic
│   └── transaction-history.js # History page logic
├── pages/
│   └── transaction-history.html # Transaction history page
└── docs/
    ├── README.md              # This file
    ├── QUICKSTART.md          # Quick start guide
    └── DATA_FORMAT.md         # Data structure & export
```

## 🎯 Future Enhancement Ideas

- GCash API integration for automatic transactions
- Monthly/yearly expense reports
- Search functionality
- CSV export
- Dark/Light theme toggle
- Multi-language support
- Cloud backup
- Recurring transactions

## 📝 Usage Examples

### Adding a Salary Income
1. Click "Add Income"
2. Amount: 15000
3. Description: Monthly Salary
4. Mode: Physical Cash
5. Date: Today's date
6. Click "Add Transaction"

### Recording Coffee Shop Expense
1. Click "Add Expense"
2. Amount: 125.50
3. Description: Jollibee Lunch
4. Mode: Physical Cash
5. Date: Today's date
6. Click "Add Transaction"

## 🤝 Support

For issues or suggestions, check:
1. Browser console (F12 > Console tab) for error messages
2. Ensure all files are in the same directory
3. Try a different browser
4. Clear browser cache and cookies

## 📄 License

This project is created for educational and personal use.

## 🙏 Credits

Built with:
- Vanilla HTML5
- CSS3 with modern features (Grid, Flexbox, CSS Variables)
- Pure JavaScript (no dependencies)
- Semantic markup
- Progressive Web App standards

---

**Version**: 1.0.0  
**Last Updated**: 2026 
**Status**: Stable & Production Ready

Enjoy tracking your money! 💚
