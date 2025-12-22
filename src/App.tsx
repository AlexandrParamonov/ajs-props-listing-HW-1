import itemsRaw from './data/etsy.json';
import Listing from './components/Listing';
import type { ListingItem } from './components/Listing';
import './index.css';

const items = itemsRaw as ListingItem[];

export default function App() {
  return (
    <div className="container">
      <Listing items={items} />
    </div>
  );
}