export function getWhatsAppLink(productName: string, price: number, currency: string) {
  const phoneNumber = "233542702541"; 
  const message = `Hello Luxury Trends! I am interested in purchasing this product:\n\n*${productName}*\nPrice: ${currency} ${price.toFixed(2)}\n\nPlease provide availability and delivery information.`;
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
}