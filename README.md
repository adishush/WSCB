# WhatsApp Shopping List Bot (Hebrew) 🛒

A WhatsApp bot that helps you and your wife manage shopping lists in Hebrew. Each person can add, remove, edit quantities, and view the updated grocery list.

## Features ✨

- **Hebrew Language Support**: Full Hebrew interface and commands
- **Multi-User Support**: Both you and your wife can use the bot
- **Simple Commands**: Add items by just typing their name
- **Quantity Management**: Add quantities, edit amounts, remove items
- **Persistent Storage**: Shopping list is saved and persists between sessions
- **Real-time Updates**: Get updated list after each change

## Prerequisites 📋

1. **Install Node.js**: Download from [nodejs.org](https://nodejs.org/)
2. **WhatsApp Account**: You'll need WhatsApp installed on your phone

## Installation 🚀

1. **Install Node.js** (if not already installed):
   - Go to https://nodejs.org/
   - Download the LTS version
   - Run the installer

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start the Bot**:
   ```bash
   npm start
   ```

4. **Scan QR Code**:
   - A QR code will appear in your terminal
   - Open WhatsApp on your phone
   - Go to WhatsApp Web settings
   - Scan the QR code

## Usage Examples 💬

### Adding Items
```
חלב
הוסף לחם
קנה עגבניות 3
צריך גבינה 2
```

### Removing Items
```
הסר חלב
מחק לחם
```

### Editing Quantities
```
עדכן חלב 2
שנה עגבניות 5
```

### Viewing List
```
רשימה
הצג
מה יש
```

### Other Commands
```
עזרה - Show help
נקה הכל - Clear entire list
```

## Hebrew Commands 🔤

### הוספה (Add)
- הוסף [מוצר]
- צריך [מוצר]
- קנה [מוצר]
- Just type the product name: "חלב", "לחם"

### הסרה (Remove)  
- הסר [מוצר]
- מחק [מוצר]

### עריכה (Edit)
- עדכן [מוצר] [כמות]
- שנה [מוצר] [כמות]

### תצוגה (View)
- רשימה
- הצג
- מה יש

### ניקוי (Clear)
- נקה הכל
- מחק הכל

## File Structure 📁

```
ShoppingListBot/
├── package.json          # Project configuration
├── bot.js                # Main bot file
├── shoppingList.js       # Shopping list management
├── hebrewCommandProcessor.js  # Hebrew command parsing
├── shopping_list.json    # Data storage (created automatically)
└── README.md            # This file
```

## How It Works 🔧

1. **Message Reception**: Bot receives WhatsApp messages
2. **Hebrew Processing**: Parses Hebrew commands and extracts items/quantities
3. **List Management**: Updates the shopping list based on commands
4. **Response**: Sends back updated list in Hebrew
5. **Persistence**: Saves changes to JSON file

## Troubleshooting 🔧

### Common Issues:

1. **QR Code not showing**: Make sure your terminal supports Unicode characters
2. **Hebrew text issues**: Ensure your terminal/console supports Hebrew text display
3. **Bot not responding**: Check internet connection and WhatsApp Web status

### Logs:
The bot will show logs in Hebrew in your terminal to help debug issues.

## Contributing 🤝

Feel free to modify the bot for your specific needs! The code is modular and easy to extend.

## License 📄

MIT License - Feel free to use and modify!
