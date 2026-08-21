import { useState } from 'react';
import { X, Trash2, Plus, Minus, Send, Phone, ShoppingBag, Receipt, Check, Copy } from 'lucide-react';
import { CartItem } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onExploreMenu: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onExploreMenu
}: CartDrawerProps) {
  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [customerName, setCustomerName] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.item.price * item.quantity, 0);
  const gst = Math.round(subtotal * 0.05); // 5% GST
  const total = subtotal + gst;

  // Generate WhatsApp formatted text
  const generateWhatsAppMessage = () => {
    let msg = `*🍽️ ANAGHA RESTAURANTS - NEW ORDER INQUIRY*\n`;
    msg += `------------------------------------\n`;
    msg += `*Order Type:* ${orderType === 'dine-in' ? 'Dine-In Table Order' : 'Takeaway / Pre-Order'}\n`;
    if (customerName) msg += `*Customer Name:* ${customerName}\n`;
    if (orderType === 'dine-in' && tableNumber) msg += `*Table / Cabin:* ${tableNumber}\n`;
    msg += `*Location:* Near SKMU Main Gate, Dumka\n\n`;
    msg += `*Dishes Ordered:*\n`;

    cartItems.forEach((cItem, idx) => {
      msg += `${idx + 1}. ${cItem.item.name} x ${cItem.quantity} = ₹${cItem.item.price * cItem.quantity}\n`;
    });

    msg += `\n------------------------------------\n`;
    msg += `*Subtotal:* ₹${subtotal}\n`;
    msg += `*GST (5%):* ₹${gst}\n`;
    msg += `*Total Estimate:* ₹${total}\n`;
    if (specialNotes) msg += `*Special Request:* ${specialNotes}\n`;
    msg += `\n_Sent via ANAGHA RESTAURANTS App_`;

    return encodeURIComponent(msg);
  };

  const handleSendWhatsApp = () => {
    const url = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${generateWhatsAppMessage()}`;
    window.open(url, '_blank');
  };

  const handleCopyBill = () => {
    let text = `ANAGHA RESTAURANTS DUMKA - BILL ESTIMATE\n`;
    cartItems.forEach((c) => {
      text += `${c.item.name} x ${c.quantity} - ₹${c.item.price * c.quantity}\n`;
    });
    text += `Total: ₹${total} (incl. GST)`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over Drawer Panel */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#121212] border-l border-[#d6ad60]/30 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-stone-800 bg-[#161616] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#1e1b13] border border-[#d6ad60] flex items-center justify-center text-[#d6ad60]">
                <Receipt className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-white font-medium">Table Order & Bill</h3>
                <span className="text-xs text-[#d6ad60]">
                  {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in bill
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-white hover:bg-stone-800 rounded-sm transition-colors"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#181818] border border-stone-800 mx-auto flex items-center justify-center text-stone-500">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-serif text-white text-lg">Your Order List is Empty</h4>
                  <p className="text-stone-400 text-xs mt-1 max-w-xs mx-auto">
                    Explore our menu and add your favourite tandoori starters, royal curries, or biryani.
                  </p>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onExploreMenu();
                  }}
                  className="px-5 py-2.5 bg-[#d6ad60] text-black font-semibold text-xs uppercase tracking-wider rounded-sm hover:bg-[#f0d08a]"
                >
                  Browse Menu Highlights
                </button>
              </div>
            ) : (
              <>
                {/* Order Type Toggle */}
                <div className="grid grid-cols-2 gap-2 bg-[#181818] p-1 rounded-sm border border-stone-800">
                  <button
                    onClick={() => setOrderType('dine-in')}
                    className={`py-2 text-xs font-semibold uppercase tracking-wider rounded-xs transition-all ${
                      orderType === 'dine-in'
                        ? 'bg-[#d6ad60] text-black shadow'
                        : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    Dine-In Table Order
                  </button>
                  <button
                    onClick={() => setOrderType('takeaway')}
                    className={`py-2 text-xs font-semibold uppercase tracking-wider rounded-xs transition-all ${
                      orderType === 'takeaway'
                        ? 'bg-[#d6ad60] text-black shadow'
                        : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    Takeaway / Pre-Order
                  </button>
                </div>

                {/* Items List */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-stone-400 font-medium">
                    <span>SELECTED DISHES</span>
                    <button
                      onClick={onClearCart}
                      className="text-rose-400 hover:text-rose-300 text-[11px] underline"
                    >
                      Clear All
                    </button>
                  </div>

                  {cartItems.map((cartItem) => (
                    <div
                      key={cartItem.item.id}
                      className="bg-[#181818] border border-stone-800 p-3.5 rounded-sm flex items-center justify-between gap-3"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              cartItem.item.dietary === 'veg' ? 'bg-emerald-400' : 'bg-rose-500'
                            }`}
                          />
                          <h5 className="font-serif text-sm text-white font-medium truncate">
                            {cartItem.item.name}
                          </h5>
                        </div>
                        <div className="text-xs text-[#d6ad60] font-mono mt-0.5">
                          ₹{cartItem.item.price} x {cartItem.quantity} = ₹
                          {cartItem.item.price * cartItem.quantity}
                        </div>
                      </div>

                      {/* Quantity Modifier */}
                      <div className="flex items-center gap-1.5 bg-[#222] border border-stone-700 px-2 py-1 rounded-xs">
                        <button
                          onClick={() => onUpdateQuantity(cartItem.item.id, -1)}
                          className="w-5 h-5 text-stone-400 hover:text-white flex items-center justify-center"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-white w-4 text-center">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(cartItem.item.id, 1)}
                          className="w-5 h-5 text-stone-400 hover:text-white flex items-center justify-center"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(cartItem.item.id)}
                        className="text-stone-500 hover:text-rose-400 p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Additional Inputs */}
                <div className="space-y-3 pt-2">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-stone-400 mb-1">
                      Your Name (Optional)
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Avishek"
                      className="w-full bg-[#181818] border border-stone-700 text-xs text-white p-2.5 rounded-sm focus:outline-none focus:border-[#d6ad60]"
                    />
                  </div>

                  {orderType === 'dine-in' && (
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-stone-400 mb-1">
                        Table / Seating Zone
                      </label>
                      <input
                        type="text"
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        placeholder="e.g. Table 4 / Family Cabin"
                        className="w-full bg-[#181818] border border-stone-700 text-xs text-white p-2.5 rounded-sm focus:outline-none focus:border-[#d6ad60]"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-stone-400 mb-1">
                      Cooking Notes / Spice Preference
                    </label>
                    <input
                      type="text"
                      value={specialNotes}
                      onChange={(e) => setSpecialNotes(e.target.value)}
                      placeholder="e.g. Less spicy, extra onions & mint chutney"
                      className="w-full bg-[#181818] border border-stone-700 text-xs text-white p-2.5 rounded-sm focus:outline-none focus:border-[#d6ad60]"
                    />
                  </div>
                </div>

                {/* Bill Breakdown */}
                <div className="bg-[#181818] border border-stone-800 p-4 rounded-sm space-y-2 text-xs">
                  <div className="flex justify-between text-stone-400">
                    <span>Items Subtotal</span>
                    <span className="text-white font-mono">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-stone-400">
                    <span>GST (5%)</span>
                    <span className="text-white font-mono">₹{gst}</span>
                  </div>
                  <div className="border-t border-stone-700 pt-2 flex justify-between text-sm font-serif font-bold text-[#f0d08a]">
                    <span>Estimated Total</span>
                    <span className="font-mono text-base">₹{total}</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Footer Actions */}
          {cartItems.length > 0 && (
            <div className="p-5 border-t border-stone-800 bg-[#161616] space-y-2.5">
              <button
                onClick={handleSendWhatsApp}
                className="w-full py-3 bg-[#25D366] hover:bg-[#20ba5a] text-black font-bold uppercase tracking-wider text-xs rounded-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20"
                id="cart-whatsapp-order-btn"
              >
                <Send className="w-4 h-4" />
                <span>Send Order on WhatsApp</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${RESTAURANT_INFO.phone}`}
                  className="py-2.5 border border-[#d6ad60] text-[#d6ad60] hover:bg-[#d6ad60] hover:text-black font-semibold uppercase tracking-wider text-[11px] rounded-sm transition-colors flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call to Confirm</span>
                </a>

                <button
                  onClick={handleCopyBill}
                  className="py-2.5 border border-stone-700 text-stone-300 hover:text-white hover:bg-stone-800 font-semibold uppercase tracking-wider text-[11px] rounded-sm transition-colors flex items-center justify-center gap-1.5"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
                </button>
              </div>

              <p className="text-center text-[10px] text-stone-500">
                Payment is made directly at the restaurant counter (Cash / UPI / Cards accepted).
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
