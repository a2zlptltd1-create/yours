import StoreLayout from '@/components/store-layout';
import ShopPage from '@/components/shop-page';

export default function CollectionsRoute() {
  return (
    <StoreLayout>
      <ShopPage eyebrow="Explore the range" title="Collections" />
    </StoreLayout>
  );
}