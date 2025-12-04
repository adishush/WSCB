class HebrewCommandProcessor {
    constructor() {
        // Hebrew command patterns
        this.commands = {
            add: ['הוסף', 'צריך', 'תוסיף', 'להוסיף', 'הוספה', 'קנה', 'קני'],
            remove: ['הסר', 'תסיר', 'להסיר', 'מחק', 'תמחק', 'למחוק', 'ביטול', 'לא צריך', 'בטל', 'בוטל', 'גמרנו', 'סגור', 'לא רוצה', 'לא רוצים'],
            edit: ['עדכן', 'תעדכן', 'שנה', 'תשנה', 'עריכה', 'שינוי', 'לשנות', 'רק', 'אך רק', 'לא צריך', 'רק צריך', 'בעצם', 'בסוף', 'מספיק'],
            show: ['הצג', 'תציג', 'רשימה', 'מה יש', 'הראה', 'הראי'],
            clear: ['נקה', 'תנקה', 'מחק הכל', 'נקה הכל', 'איפוס'],
            help: ['עזרה', 'הדרכה', 'איך', 'פקודות', 'מדריך', 'איך להשתמש', 'איך עובד', 'איך משתמשים', 'לא יודע', 'לא מבין', 'לא יודעת', 'לא מבינה', 'איך משתמשות']
        };

        // Number words in Hebrew
        this.hebrewNumbers = {
            'אחד': 1, 'שניים': 2, 'שלושה': 3, 'ארבעה': 4, 'חמישה': 5,
            'שישה': 6, 'שבעה': 7, 'שמונה': 8, 'תשעה': 9, 'עשרה': 10,
            'אחת': 1, 'שתיים': 2, 'שלוש': 3, 'ארבע': 4, 'חמש': 5,
            'שש': 6, 'שבע': 7, 'שמונה': 8, 'תשע': 9, 'עשר': 10
        };
    }

    // Parse incoming message and determine command type and parameters
    parseMessage(messageText) {
        const text = messageText.trim();
        const words = text.split(/\s+/);
        
        // Detect command type
        const commandType = this.detectCommandType(text.toLowerCase());
        
        // Only respond if a valid command keyword is detected
        if (!commandType) {
            return { type: 'unknown' }; // Don't respond to random messages
        }

        switch (commandType) {
            case 'add':
                return this.parseAddCommand(text);
            case 'remove':
                return this.parseRemoveCommand(text);
            case 'edit':
                return this.parseEditCommand(text);
            case 'show':
                return { type: 'show' };
            case 'clear':
                return { type: 'clear' };
            case 'help':
                return { type: 'help' };
            default:
                return { type: 'unknown' };
        }
    }

    // Detect command type from text
    detectCommandType(text) {
        for (const [commandType, keywords] of Object.entries(this.commands)) {
            for (const keyword of keywords) {
                if (text.includes(keyword)) {
                    return commandType;
                }
            }
        }
        return null;
    }

    // Parse add command: "הוסף חלב 2" or just "חלב"
    parseAddCommand(text) {
        // Remove command words
        let cleanText = text;
        for (const keyword of this.commands.add) {
            cleanText = cleanText.replace(new RegExp(keyword, 'gi'), '').trim();
        }

        // Extract quantity and item name
        const { quantity, itemName } = this.extractQuantityAndItem(cleanText || text);
        
        return {
            type: 'add',
            item: itemName,
            quantity: quantity
        };
    }

    // Parse remove command: "הסר חלב"
    parseRemoveCommand(text) {
        let cleanText = text;
        for (const keyword of this.commands.remove) {
            cleanText = cleanText.replace(new RegExp(keyword, 'gi'), '').trim();
        }

        return {
            type: 'remove',
            item: cleanText
        };
    }

    // Parse edit command: "עדכן חלב 3"
    parseEditCommand(text) {
        let cleanText = text;
        for (const keyword of this.commands.edit) {
            cleanText = cleanText.replace(new RegExp(keyword, 'gi'), '').trim();
        }

        const { quantity, itemName } = this.extractQuantityAndItem(cleanText);
        
        return {
            type: 'edit',
            item: itemName,
            quantity: quantity
        };
    }

    // Extract quantity and item name from text
    extractQuantityAndItem(text) {
        let quantity = 1;
        let itemName = text.trim();

        // Look for numbers at the end or beginning
        const numberAtEnd = text.match(/(.+?)\s+(\d+)$/);
        const numberAtStart = text.match(/^(\d+)\s+(.+)/);
        
        if (numberAtEnd) {
            itemName = numberAtEnd[1].trim();
            quantity = parseInt(numberAtEnd[2]);
        } else if (numberAtStart) {
            quantity = parseInt(numberAtStart[1]);
            itemName = numberAtStart[2].trim();
        } else {
            // Look for Hebrew number words
            for (const [hebrewNum, numValue] of Object.entries(this.hebrewNumbers)) {
                if (text.includes(hebrewNum)) {
                    quantity = numValue;
                    itemName = text.replace(hebrewNum, '').trim();
                    break;
                }
            }
        }

        return { quantity: Math.max(1, quantity), itemName };
    }

    // Generate help message in Hebrew
    getHelpMessage() {
        return `🤖 *בוט רשימת קניות*

*פקודות זמינות:*

📝 *הוספה:*
• "הוסף מלאפונים 10"
• "צריך חלב 2"
• "תוסיף לחם"

❌ *הסרת מוצר מסוים:*
• "הסר מלאפונים" (מסיר לחלוטין)
• "מחק חלב" 
• "לא צריך לחם"
• "בטל עגבניות"

✏️ *עדכון כמות:*
• "עדכן מלאפונים 6" (משנה מ-10 ל-6)
• "שנה חלב 1"
• "רק צריך לחם 2"
• "בעצם עגבניות 5"

📋 *תצוגה:*
• "רשימה" או "הצג"
• "מה יש"

🗑️ *מחיקת כל הרשימה:*
• "נקה הכל" או "מחק הכל"

💡 *דוגמאות שימוש:*
• "הוסף מלאפונים 10" → מוסיף 10 מלאפונים
• "עדכן מלאפונים 6" → משנה ל-6 מלאפונים
• "הסר מלאפונים" → מסיר לחלוטין`;
    }
}

module.exports = HebrewCommandProcessor;
