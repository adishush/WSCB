import json
import os
from datetime import datetime
import re
from webwhatsapi import WhatsAPIDriver

class ShoppingListBot:
    def __init__(self):
        self.driver = None
        self.shopping_list = []
        self.data_file = "shopping_list.json"
        self.target_group = "Shopping List"  # Change to your group name
        self.load_shopping_list()
        
    def load_shopping_list(self):
        """Load shopping list from file"""
        try:
            if os.path.exists(self.data_file):
                with open(self.data_file, 'r') as f:
                    data = json.load(f)
                    self.shopping_list = data.get('items', [])
            print(f"Loaded {len(self.shopping_list)} items from shopping list")
        except Exception as e:
            print(f"Error loading shopping list: {e}")
            self.shopping_list = []
    
    def save_shopping_list(self):
        """Save shopping list to file"""
        try:
            data = {
                'items': self.shopping_list,
                'last_updated': datetime.now().isoformat()
            }
            with open(self.data_file, 'w') as f:
                json.dump(data, f, indent=2)
        except Exception as e:
            print(f"Error saving shopping list: {e}")
    
    def start_driver(self):
        """Initialize WhatsApp Web driver"""
        print("Starting WhatsApp Web...")
        self.driver = WhatsAPIDriver(loadstyles=True)
        print("Please scan the QR code to login to WhatsApp Web")
        self.driver.wait_for_login()
        print("Login successful!")
    
    def add_item(self, item):
        """Add item to shopping list"""
        item = item.strip().lower()
        if item and item not in [i.lower() for i in self.shopping_list]:
            self.shopping_list.append(item.title())
            self.save_shopping_list()
            return f"✅ Added '{item.title()}' to the shopping list"
        elif item in [i.lower() for i in self.shopping_list]:
            return f"ℹ️ '{item.title()}' is already in the shopping list"
        return "❌ Please specify an item to add"
    
    def remove_item(self, item):
        """Remove item from shopping list"""
        item = item.strip()
        for i, list_item in enumerate(self.shopping_list):
            if list_item.lower() == item.lower():
                removed_item = self.shopping_list.pop(i)
                self.save_shopping_list()
                return f"✅ Removed '{removed_item}' from the shopping list"
        return f"❌ '{item.title()}' not found in the shopping list"
    
    def clear_list(self):
        """Clear the entire shopping list"""
        count = len(self.shopping_list)
        self.shopping_list = []
        self.save_shopping_list()
        return f"✅ Cleared shopping list ({count} items removed)"
    
    def show_list(self):
        """Display current shopping list"""
        if not self.shopping_list:
            return "📝 Shopping list is empty"
        
        list_text = "🛒 *Current Shopping List:*\n\n"
        for i, item in enumerate(self.shopping_list, 1):
            list_text += f"{i}. {item}\n"
        list_text += f"\n_Total: {len(self.shopping_list)} items_"
        return list_text
    
    def process_message(self, message_text):
        """Process incoming message and return response"""
        message = message_text.lower().strip()
        
        # Help command
        if message in ['help', '/help', '?']:
            return self.get_help_message()
        
        # Show list commands
        if message in ['list', 'show', 'show list', '/list', 'shopping list']:
            return self.show_list()
        
        # Add item commands
        add_patterns = [
            r'^add (.+)$',
            r'^\+ (.+)$',
            r'^buy (.+)$',
            r'^need (.+)$'
        ]
        
        for pattern in add_patterns:
            match = re.match(pattern, message)
            if match:
                return self.add_item(match.group(1))
        
        # Remove item commands
        remove_patterns = [
            r'^remove (.+)$',
            r'^delete (.+)$',
            r'^- (.+)$',
            r'^done (.+)$',
            r'^got (.+)$'
        ]
        
        for pattern in remove_patterns:
            match = re.match(pattern, message)
            if match:
                return self.remove_item(match.group(1))
        
        # Clear list command
        if message in ['clear', 'clear list', 'empty', 'reset']:
            return self.clear_list()
        
        # If message contains shopping-related keywords, provide hint
        shopping_keywords = ['buy', 'need', 'get', 'purchase', 'shopping']
        if any(keyword in message for keyword in shopping_keywords):
            return "💡 Try: 'add [item]' or 'list' to see commands. Type 'help' for all options."
        
        return None  # Don't respond to non-shopping related messages
    
    def get_help_message(self):
        """Return help message with available commands"""
        return """🤖 *Shopping List Bot Commands:*

📝 *View List:*
• `list` or `show` - Show current list

➕ *Add Items:*
• `add milk` - Add item
• `+ bread` - Add item
• `buy eggs` - Add item
• `need sugar` - Add item

➖ *Remove Items:*
• `remove milk` - Remove item
• `- bread` - Remove item
• `done eggs` - Remove item
• `got sugar` - Remove item

🗑️ *Other:*
• `clear` - Clear entire list
• `help` - Show this message

_Simply type your command in the group!_ 🛒"""
    
    def run(self):
        """Main bot loop"""
        try:
            self.start_driver()
            print(f"Bot is running! Monitoring group: {self.target_group}")
            print("Commands: add [item], remove [item], list, clear, help")
            
            while True:
                try:
                    # Get unread messages
                    unread = self.driver.get_unread()
                    
                    for message_group in unread:
                        group_name = message_group.chat.name
                        
                        # Only process messages from target group
                        if group_name == self.target_group:
                            for message in message_group.messages:
                                # Skip messages from the bot itself
                                print(f"Message from {message.sender.get_safe_name()}: {message.content}")
                                
                                # Process the message
                                response = self.process_message(message.content)
                                
                                if response:
                                    print(f"Responding: {response}")
                                    # Send response to the group
                                    self.driver.send_message_to_id(message_group.chat.id, response)
                    
                    # Mark messages as read
                    self.driver.driver.execute_script("window.Store.Msg.markAllRead();")
                    
                except Exception as e:
                    print(f"Error processing messages: {e}")
                
                # Wait a bit before checking again
                import time
                time.sleep(2)
                
        except KeyboardInterrupt:
            print("\nBot stopped by user")
        except Exception as e:
            print(f"Bot error: {e}")
        finally:
            if self.driver:
                self.driver.quit()

if __name__ == "__main__":
    # Create and run the bot
    bot = ShoppingListBot()
    
    # You can change the target group name here
    bot.target_group = "Shopping List"  # Change to your actual group name
    
    print("=== WhatsApp Shopping List Bot / בוט רשימת קניות לווטסאפ ===")
    print("Make sure you have a group called 'Shopping List' or change the group name in the code")
    print("וודא שיש לך קבוצה בשם 'Shopping List' או שנה את השם בקוד")
    print("Press Ctrl+C to stop the bot / לחץ Ctrl+C כדי לעצור את הבוט")
    print()
    
    bot.run()