import Pricing from '@/components/ui/Pricing/Pricing';
import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import {
  getAgeVerified,
  getProducts,
  getSubscription,
  getUser,
  getUserDetails
} from '@/utils/supabase/queries';
import { Chat } from '@/components/ui/Chat/chat';
import { TooltipProvider } from '@radix-ui/react-tooltip';
import GenerationCounter from '@/components/ui/GenerationCounter/generation-counter';

export default async function PricingPage() {
  const supabase = createClient();
  const [user, products, subscription, ageVerified] = await Promise.all([
    getUser(supabase),
    getProducts(supabase),
    getSubscription(supabase),
    getAgeVerified(supabase),
  ]);

  if (!user) {
    return (
      <div>
        <Pricing
          user={user}
          products={products ?? []}
          subscription={subscription}
        />
      </div>
    )
  }

  if(user && !ageVerified) {
    return redirect('/verification/age');
  } 
  return (
    <div>
      <TooltipProvider>
        <Chat />
      </TooltipProvider>
    </div>
        
  );
}
