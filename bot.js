const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const ShoppingListManager = require('./shoppingList');
const HebrewCommandProcessor = require('./hebrewCommandProcessor');

class WhatsAppShoppingBot {
    constructor() {
        this.client = new Client({
            authStrategy: new LocalAuth(),
            puppeteer: {
                headless: true,
                args: ['--no-sandbox', '--disable-setuid-sandbox']
            }
        });
        
        this.shoppingList = new ShoppingListManager();
        this.commandProcessor = new HebrewCommandProcessor();
        
        // Bot owner - always allowed to use commands
        this.botOwnerNumber = null;
        
        // Configuration for allowed group
        this.allowedGroupName = 'SB Shopping';
        this.allowedGroupId = null;
        
        this.setupEventHandlers();
    }

    setupEventHandlers() {
        // QR Code generation
        this.client.on('qr', (qr) => {
            console.log('📱 סרוק את הקוד QR עם WhatsApp:');
            qrcode.generate(qr, { small: true });
        });

        // Bot ready
        this.client.on('ready', async () => {
            console.log('✅ בוט רשימת הקניות מוכן לשימוש!');
            
            // Set bot owner number
            try {
                const clientInfo = await this.client.info;
                const me = await this.client.getContactById(clientInfo.wid._serialized);
                this.botOwnerNumber = me.id.user;
                console.log('👑 Bot owner info:', {
                    number: this.botOwnerNumber,
                    name: me.name || 'Unknown',
                    pushname: me.pushname || 'Unknown'
                });
            } catch (error) {
                console.error('❌ Error setting bot owner:', error);
            }
            
            // List available groups
            try {
                const chats = await this.client.getChats();
                const groups = chats.filter(chat => chat.isGroup);
                console.log(`\n📱 Available groups (${groups.length}):`);
                groups.forEach(group => console.log(`- "${group.name}"`));
            } catch (error) {
                console.error('❌ Error getting group list:', error);
            }
            
            console.log(`\n📞 Bot is responding in group: "${this.allowedGroupName}"`);
            console.log('📞 Send "עזרה" to see available commands');
        });

        // Message handling
        this.client.on('message', async (message) => {
            try {
                // Get chat and contact info
                const chat = await message.getChat();
                const contact = await message.getContact();
                
                // Debug logging
                console.log(`\n📨 Message from: ${contact.name || contact.number || 'Unknown'}`);
                console.log(`📨 In chat: ${chat.name}`);
                console.log(`📨 Content: "${message.body}"`);
                
                // Debug message info
                console.log('📨 Message details:', {
                    fromMe: message.fromMe,
                    fromNumber: contact.id.user,
                    botOwner: this.botOwnerNumber,
                    groupName: chat.name,
                    isGroup: chat.isGroup
                });

                // Only respond in the allowed group
                if (!chat.isGroup || chat.name !== this.allowedGroupName) {
                    console.log(`🚫 Skipping message: only responding in "${this.allowedGroupName}" group`);
                    return;
                }

                // Check if message is from owner for logging purposes
                const isFromOwner = message.fromMe || contact.id.user === this.botOwnerNumber;
                console.log(`� Is from owner: ${isFromOwner}`);
                
                // Process if: 
                // 1. Message is from owner (always process)
                // 2. Message is from allowed group
                if (isFromOwner || (chat.isGroup && chat.name === this.allowedGroupName)) {
                    // Process the message
                    await this.handleMessage(message);
                } else {
                    console.log(`🚫 Skipping message: not from owner and not from allowed group`);
                }
                
                // Process the message
                await this.handleMessage(message);
                
            } catch (error) {
                console.error('❌ Error processing message:', error);
            }
        });

        // Authentication events
        this.client.on('authenticated', () => {
            console.log('🔐 Authentication successful');
        });

        this.client.on('auth_failure', (error) => {
            console.error('❌ Authentication failed:', error);
        });

        this.client.on('disconnected', (reason) => {
            console.log('⚠️ Disconnected:', reason);
        });
    }

    async handleMessage(message) {
        try {
            // Parse command
            const command = this.commandProcessor.parseMessage(message.body);
            console.log(`🧠 Command: type=${command.type}, item=${command.item || 'N/A'}, quantity=${command.quantity || 'N/A'}`);
            
            let response = '';
            switch (command.type) {
                case 'add':
                    if (command.item) {
                        const newItem = this.shoppingList.addItem(command.item, command.quantity);
                        response = `✅ נוסף: ${newItem.originalName}${command.quantity > 1 ? ` (${command.quantity})` : ''}\n\n`;
                        response += this.shoppingList.getFormattedList();
                    } else {
                        response = '❌ אנא ציין מה להוסיף לרשימה';
                    }
                    break;

                case 'remove':
                    if (command.item) {
                        const removedItem = this.shoppingList.removeItem(command.item);
                        if (removedItem) {
                            response = `🗑️ ${removedItem.originalName} הוסר מהרשימה\n\n` + this.shoppingList.getFormattedList();
                        } else {
                            response = `❌ ${command.item} לא נמצא ברשימה`;
                        }
                    } else {
                        response = '❌ אנא ציין מה להסיר מהרשימה';
                    }
                    break;

                case 'edit':
                    if (command.item) {
                        const updatedItem = this.shoppingList.updateQuantity(command.item, command.quantity);
                        if (updatedItem) {
                            response = `✏️ ${updatedItem.originalName} עודכן ל-${updatedItem.quantity}\n\n`;
                            response += this.shoppingList.getFormattedList();
                        } else {
                            response = `❌ ${command.item} לא נמצא ברשימה`;
                        }
                    } else {
                        response = '❌ אנא ציין מה לעדכן';
                    }
                    break;

                case 'show':
                    response = this.shoppingList.getFormattedList();
                    break;

                case 'clear':
                    this.shoppingList.clearList();
                    response = '🗑️ רשימת הקניות נמחקה בהצלחה!';
                    break;

                case 'help':
                    response = this.commandProcessor.getHelpMessage();
                    break;

                case 'unknown':
                    // If message contains "עזרה", show help
                    if (message.body.includes('עזרה')) {
                        response = this.commandProcessor.getHelpMessage();
                    }
                    break;
            }

            if (response) {
                await message.reply(response);
            }

        } catch (error) {
            console.error('❌ Error handling message:', error);
            await message.reply('🚫 אירעה שגיאה בעיבוד הפקודה. אנא נסה שנית.');
        }
    }

    async start() {
        console.log('🚀 מפעיל בוט רשימת קניות...');
        await this.client.initialize();
    }

    async stop() {
        console.log('🛑 מכבה את הבוט...');
        await this.client.destroy();
    }
}

// Create and start bot instance
const bot = new WhatsAppShoppingBot();

// Handle graceful shutdown
process.on('SIGINT', async () => {
    console.log('\n🛑 מקבל אות כיבוי...');
    await bot.stop();
    process.exit(0);
});

process.on('SIGTERM', async () => {
    console.log('\n🛑 מקבל אות סיום...');
    await bot.stop();
    process.exit(0);
});

// Start the bot
bot.start().catch(error => {
    console.error('❌ שגיאה בהפעלת הבוט:', error);
    process.exit(1);
});

module.exports = WhatsAppShoppingBot;
