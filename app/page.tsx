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
var path = require('path');
import { promises as fs } from 'fs';

export default async function PricingPage() {
  //const promisePath = await fs.readdir(path.resolve(path.join(process.cwd(), '/app/data')));
  //const file = await fs.readFile(process.cwd() + '/app/data/synth.yml', 'utf8');
  //const data = JSON.parse(file);
  const supabase = createClient();
  const [user, products, subscription, ageVerified] = await Promise.all([
    getUser(supabase),
    getProducts(supabase),
    getSubscription(supabase),
    getAgeVerified(supabase),
  ]);

  //console.log(promisePath);
  /*
  return <div>
    <p>{file}</p>
  </div>
   */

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
