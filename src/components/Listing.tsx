export interface MainImage{
    url_570xN: string;
}

export interface ListingItem {
    listing_id: number;
    url?: string;
    MainImage?: MainImage;
    title?: string;
    currency_code: string;
    price: string;
    quantity: number;
}
interface ListingProps {
    items?:ListingItem[];
}
function formatTitle(title?: string):string{
    if(!title) return 'No title';
    return title?.length > 50 ? title?.slice (0, 50)+ '...' : title;
}
function formatPrice(price: string, code: string):string{
      switch (code) {
    case 'USD':
      return `$${price}`;
    case 'EUR':
      return `€${price}`;
    case 'GBP':
      return `£${price}`;
    default:
      return `${code} ${price}`;
  }
}
function getStockClass(quantity: number): string {
  if (quantity <= 10) return 'stock-low';
  if (quantity <= 20) return 'stock-medium';
  return 'stock-high';
}
export default function Listing ({items = []}:ListingProps){
return (
    <div className="listing">
      {items.map((item) => (
        <div className="product-card" key={item.listing_id}>
          <img
            className="product-image"
            src={item.MainImage?.url_570xN || ''}
            alt={item.title || 'No title'}
          />

          <div className="product-info">
            <h3 className="product-title">
              {formatTitle(item.title)}
            </h3>

            <div className="price-container">
              <div className="product-price">
                {formatPrice(item.price, item.currency_code)}
              </div>

              <span
                className={`stock-badge ${getStockClass(item.quantity)}`}
              >
                {item.quantity} left
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}