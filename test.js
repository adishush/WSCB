// Test file for WhatsApp Shopping Bot Hebrew functionality
const ShoppingListManager = require('./shoppingList');
const HebrewCommandProcessor = require('./hebrewCommandProcessor');

console.log('🧪 בודק את פונקציונליות הבוט בעברית...\n');

// Test Shopping List Manager
console.log('📝 בודק מנהל רשימת קניות:');
const shoppingList = new ShoppingListManager();

// Test adding items
console.log('\n➕ בודק הוספת פריטים:');
shoppingList.addItem('חלב', 2);
shoppingList.addItem('לחם', 1);
shoppingList.addItem('עגבניות', 5);
console.log('הוספתי: חלב (2), לחם (1), עגבניות (5)');

// Test formatted list
console.log('\n📋 רשימה מעוצבת:');
console.log(shoppingList.getFormattedList());

// Test Hebrew Command Processor
console.log('\n\n🔤 בודק מעבד פקודות עברית:');
const processor = new HebrewCommandProcessor();

const testCommands = [
    'הוסף חלב 2',
    'חלב',
    'צריך לחם 3',
    'הסר עגבניות',
    'עדכן חלב 4',
    'רשימה',
    'נקה הכל',
    'עזרה'
];

console.log('\\n📝 בדיקת פקודות:');
testCommands.forEach(command => {
    const parsed = processor.parseMessage(command);
    console.log(`"${command}" => Type: ${parsed.type}, Item: ${parsed.item || 'N/A'}, Quantity: ${parsed.quantity || 'N/A'}`);
});

// Test edge cases
console.log('\\n🔬 בדיקת מקרי קצה:');
const edgeCases = [
    'עגבניות 10',
    '5 לימונים',
    'שניים בננות',
    'תוסיף שמן זית',
    'מחק הכל'
];

edgeCases.forEach(command => {
    const parsed = processor.parseMessage(command);
    console.log(`"${command}" => Type: ${parsed.type}, Item: ${parsed.item || 'N/A'}, Quantity: ${parsed.quantity || 'N/A'}`);
});

console.log('\\n✅ בדיקות הושלמו!');
console.log('\\n📖 הפעל "node bot.js" כדי להתחיל את הבוט');

// Test help message
console.log('\\n📚 הודעת עזרה:');
console.log(processor.getHelpMessage());
