export const generateWhatsAppMessage = (order) => {
  const { orderNumber, customerName, phone, address, items, totalAmount, paymentMethod } = order;

  let message = `*🛍️ NEW ORDER RECEIVED*\n\n`;
  message += `📋 *Order Number:* ${orderNumber}\n`;
  message += `👤 *Customer:* ${customerName}\n`;
  message += `📱 *Phone:* ${phone}\n`;
  message += `📍 *Address:* ${address}\n\n`;
  message += `*📦 ORDER DETAILS:*\n`;
  message += `━━━━━━━━━━━━━━━━\n`;

  items.forEach((item, index) => {
    message += `${index + 1}. *${item.name}*\n`;
    message += `   Qty: ${item.quantity} × ₹${item.price.toLocaleString('en-IN')}\n`;
    message += `   Subtotal: ₹${(item.quantity * item.price).toLocaleString('en-IN')}\n\n`;
  });

  message += `━━━━━━━━━━━━━━━━\n`;
  message += `💰 *Total Amount:* ₹${totalAmount.toLocaleString('en-IN')}\n`;
  message += `💳 *Payment Method:* ${paymentMethod}\n\n`;
  message += `⏰ *Order Time:* ${new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })}\n\n`;
  message += `✅ Please confirm this order.`;

  return encodeURIComponent(message);
};

export const generateWhatsAppLink = (order) => {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const message = generateWhatsAppMessage(order);
  return `https://wa.me/${whatsappNumber}?text=${message}`;
};

export const openWhatsApp = (order) => {
  const link = generateWhatsAppLink(order);
  window.open(link, '_blank');
};