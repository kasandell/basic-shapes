import { createClient } from '@/utils/supabase/server';
import { getProducts, getSubscription, getUser } from '@/utils/supabase/queries';
import Pricing from '@/components/ui/Pricing/Pricing';
import type { Tables } from '@/types_db';

type Product = Tables<'products'>;
type Price = Tables<'prices'>;
interface ProductWithPrices extends Product {
  prices: Price[];
}

export default async function PricingPage() {
  const supabase = createClient();
  const [user, products, subscription] = await Promise.all([
    getUser(supabase),
    getProducts(supabase),
    getSubscription(supabase),
  ]);
  console.log(products);

  const sortedProducts: ProductWithPrices[] = (products ?? []).sort((a,b) => {
    const aPrice = a?.prices?.find(
      (price: Price) => price.interval === 'month'
    )?.unit_amount ?? null;
    const bPrice = b?.prices?.find(
      (price: Price) => price.interval === 'month'
    )?.unit_amount ?? null;
    console.log(aPrice, bPrice);
    if(aPrice === null && bPrice === null) {
      return 0;
    } else if(aPrice === null) {
      return 1;
    } else if(bPrice === null) {
      return -1;
    } else {
      if(aPrice < bPrice){
        return -1;
      }else if (aPrice > bPrice){
        return -1;
      }
      return 0;
    }
  })

    return (
      <div>
        <Pricing
          user={user}
          products={sortedProducts ?? []}
          subscription={subscription}
        />
      </div>
    );
}
