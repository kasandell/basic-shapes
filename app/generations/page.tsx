import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import {
  getUserDetails,
  getUser,
  getGenerationHistory
} from '@/utils/supabase/queries';
import GenerationHistoryPage from '@/components/ui/GenerationHistory/generation-history-page';

export default async function History() {
  const supabase = createClient();
  const [user, userDetails, generations] = await Promise.all([
    getUser(supabase),
    getUserDetails(supabase),
    getGenerationHistory(supabase)
  ]);


  if (!user) {
    return redirect('/signin');
  }

  return (
    <GenerationHistoryPage generations={generations}/>
  );
}
