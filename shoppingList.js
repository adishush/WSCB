const fs = require('fs');
const path = require('path');
const ProductCategories = require('./productCategories');

class ShoppingListManager {
    constructor() {
        this.dataFile = path.join(__dirname, 'shopping_list.json');
        this.loadList();
    }

    // Load shopping list from file
    loadList() {
        try {
            if (fs.existsSync(this.dataFile)) {
                const data = fs.readFileSync(this.dataFile, 'utf8');
                this.items = JSON.parse(data);
            } else {
                this.items = {};
            }
        } catch (error) {
            console.error('Error loading shopping list:', error);
            this.items = {};
        }
    }

    // Save shopping list to file
    saveList() {
        try {
            fs.writeFileSync(this.dataFile, JSON.stringify(this.items, null, 2), 'utf8');
        } catch (error) {
            console.error('Error saving shopping list:', error);
        }
    }

    // Add item to shopping list
    addItem(itemName, quantity = 1) {
        const normalizedName = itemName.trim().toLowerCase();
        if (this.items[normalizedName]) {
            this.items[normalizedName].quantity += quantity;
        } else {
            this.items[normalizedName] = {
                originalName: itemName.trim(),
                quantity: quantity,
                addedAt: new Date().toISOString()
            };
        }
        this.saveList();
        return this.items[normalizedName];
    }

    // Remove item from shopping list
    removeItem(itemName) {
        const normalizedName = itemName.trim().toLowerCase();
        if (this.items[normalizedName]) {
            const removedItem = this.items[normalizedName];
            delete this.items[normalizedName];
            this.saveList();
            return removedItem;
        }
        return null;
    }

    // Update item quantity
    updateQuantity(itemName, newQuantity) {
        const normalizedName = itemName.trim().toLowerCase();
        if (this.items[normalizedName]) {
            if (newQuantity <= 0) {
                return this.removeItem(itemName);
            } else {
                this.items[normalizedName].quantity = newQuantity;
                this.saveList();
                return this.items[normalizedName];
            }
        }
        return null;
    }

    // Get all items in the shopping list
    getList() {
        return Object.values(this.items).sort((a, b) => 
            new Date(a.addedAt) - new Date(b.addedAt)
        );
    }

    // Clear all items
    clearList() {
        this.items = {};
        this.saveList();
    }

    // Search for items containing a term
    searchItems(searchTerm) {
        const term = searchTerm.trim().toLowerCase();
        return Object.entries(this.items)
            .filter(([key, item]) => 
                key.includes(term) || item.originalName.toLowerCase().includes(term)
            )
            .map(([key, item]) => item);
    }

    // Get formatted list as string in Hebrew
    getFormattedList() {
        const items = this.getList();
        if (items.length === 0) {
            return 'הרשימה ריקה 📝';
        }

        let listText = '🛒 *רשימת קניות:*\n\n';
        items.forEach((item, index) => {
            const quantity = item.quantity > 1 ? ` (${item.quantity})` : '';
            listText += `${index + 1}. ${item.originalName}${quantity}\n`;
        });
        
        listText += `\n📊 סך הכל: ${items.length} פריטים`;
        return listText;
    }
}

module.exports = ShoppingListManager;
