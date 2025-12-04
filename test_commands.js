const HebrewCommandProcessor = require('./hebrewCommandProcessor');

const processor = new HebrewCommandProcessor();

// Test the commands that aren't working
const testMessages = [
    'פקודות',
    'הדרכה', 
    'עזרה',
    'הוסף חלב',
    'צריך לחם'
];

console.log('Testing Hebrew commands:');
console.log('========================');

testMessages.forEach(message => {
    console.log(`\n🧪 Testing: "${message}"`);
    const result = processor.parseMessage(message);
    console.log(`📤 Result:`, result);
    
    if (result.type === 'help') {
        console.log(`📋 Help message would show:`, processor.getHelpMessage().substring(0, 100) + '...');
    }
});
