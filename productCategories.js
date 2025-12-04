class ProductCategories {
    constructor() {
        // Product categories in Hebrew with common items
        this.categories = {
            'חלבי': [
                'חלב', 'milk', 'גבינה', 'cheese', 'יוגורט', 'yogurt', 'חמאה', 'butter',
                'שמנת', 'cream', 'קוטג', 'cottage', 'לבנה', 'מוצרלה', 'mozzarella',
                'פטה', 'feta', 'צפתית', 'גבינה צהובה', 'yellow cheese', 'חלב שקדים',
                'almond milk', 'חלב סויה', 'soy milk', 'שמנת חמוצה', 'sour cream'
            ],
            'ירקות': [
                'מלפפון', 'cucumber', 'עגבנייה', 'tomato', 'בצל', 'onion', 'שום', 'garlic',
                'גזר', 'carrot', 'פלפל', 'pepper', 'חסה', 'lettuce', 'כרוב', 'cabbage',
                'ברוקולי', 'broccoli', 'תרד', 'spinach', 'פטרוזיליה', 'parsley',
                'כוסברה', 'cilantro', 'דיל', 'dill', 'בזיליקום', 'basil', 'קישוא',
                'zucchini', 'חציל', 'eggplant', 'תפוח אדמה', 'potato', 'בטטה',
                'sweet potato', 'צנון', 'radish', 'סלרי', 'celery'
            ],
            'פירות': [
                'תפוח', 'apple', 'בננה', 'banana', 'תפוז', 'orange', 'לימון', 'lemon',
                'אבוקדו', 'avocado', 'ענבים', 'grapes', 'תות', 'strawberry', 'אפרסק',
                'peach', 'שזיף', 'plum', 'אגס', 'pear', 'מנגו', 'mango', 'אננס',
                'pineapple', 'קיווי', 'kiwi', 'רימון', 'pomegranate', 'אתרוג',
                'אשכולית', 'grapefruit', 'מלון', 'melon', 'אבטיח', 'watermelon'
            ],
            'בשר ודגים': [
                'בקר', 'beef', 'עוף', 'chicken', 'כבש', 'lamb', 'חזיר', 'pork',
                'דג', 'fish', 'סלמון', 'salmon', 'טונה', 'tuna', 'בשר טחון',
                'ground meat', 'שניצל', 'schnitzel', 'נקניק', 'sausage', 'קבב',
                'kebab', 'המבורגר', 'hamburger', 'עוף שלם', 'whole chicken',
                'חזה עוף', 'chicken breast', 'כנפיים', 'wings', 'ירכיים', 'thighs'
            ],
            'דגנים וקטניות': [
                'לחם', 'bread', 'אורז', 'rice', 'פסטה', 'pasta', 'קמח', 'flour',
                'שיבולת שועל', 'oats', 'קינואה', 'quinoa', 'עדשים', 'lentils',
                'חומוס', 'chickpeas', 'שעועית', 'beans', 'אפונה', 'peas',
                'בורגול', 'bulgur', 'כוסמת', 'spelt', 'שעורים', 'barley',
                'פיתה', 'pita', 'טורטיה', 'tortilla', 'מצה', 'matza'
            ],
            'מוצרי ניקיון': [
                'סבון', 'soap', 'שמפו', 'shampoo', 'משחה', 'toothpaste', 'מרכך',
                'conditioner', 'דטרגנט', 'detergent', 'מטליות', 'wipes', 'נייר טואלט',
                'toilet paper', 'מגבות נייר', 'paper towels', 'אבקת כביסה',
                'washing powder', 'מרכך כביסה', 'fabric softener', 'מחטא',
                'disinfectant', 'ג\'ל רחצה', 'body wash'
            ],
            'חטיפים ומתוקים': [
                'שוקולד', 'chocolate', 'ביסקויט', 'biscuit', 'עוגיות', 'cookies',
                'חטיף', 'snack', 'גלידה', 'ice cream', 'ממתק', 'candy', 'מסטיק',
                'gum', 'במבה', 'bamba', 'ביגלה', 'bagel', 'עוגה', 'cake', 'דבש',
                'honey', 'ריבה', 'jam', 'נוטלה', 'nutella', 'חמאת בטנים',
                'peanut butter'
            ],
            'משקאות': [
                'מים', 'water', 'קולה', 'cola', 'פפסי', 'pepsi', 'מיץ', 'juice',
                'בירה', 'beer', 'יין', 'wine', 'קפה', 'coffee', 'תה', 'tea',
                'אנרגיה', 'energy drink', 'סודה', 'soda', 'ספרייט', 'sprite',
                'מים מינרלים', 'mineral water', 'מיץ תפוזים', 'orange juice'
            ],
            'תבלינים ובישול': [
                'מלח', 'salt', 'פלפל', 'pepper', 'סוכר', 'sugar', 'שמן', 'oil',
                'חומץ', 'vinegar', 'תבלין', 'spice', 'כמון', 'cumin', 'פאפריקה',
                'paprika', 'כורכום', 'turmeric', 'קינמון', 'cinnamon', 'וניל',
                'vanilla', 'שמן זית', 'olive oil', 'רוטב', 'sauce', 'קטשופ',
                'ketchup', 'חרדל', 'mustard', 'מיונז', 'mayo'
            ]
        };
    }

    // Find category for a product
    categorizeProduct(productName) {
        const normalizedProduct = productName.toLowerCase().trim();
        
        for (const [category, items] of Object.entries(this.categories)) {
            for (const item of items) {
                if (normalizedProduct.includes(item.toLowerCase()) || 
                    item.toLowerCase().includes(normalizedProduct)) {
                    return category;
                }
            }
        }
        
        return 'כללי'; // Default category for unrecognized items
    }

    // Get all available categories
    getCategories() {
        return Object.keys(this.categories);
    }

    // Add a new product to a category (for future expansion)
    addProductToCategory(productName, categoryName) {
        if (this.categories[categoryName]) {
            this.categories[categoryName].push(productName.toLowerCase());
            return true;
        }
        return false;
    }
}

module.exports = ProductCategories;
