import { createClient } from '@/utils/supabase/server';
import { getGenerationHistory, getSpecificGeneration, getUser, getUserDetails } from '@/utils/supabase/queries';
import GenerationDetailPage from '@/components/ui/GenerationHistory/generation-history-detail-page';
import { redirect } from 'next/navigation';

export default async function Page({params}: {params: {id: string}}) {
  const supabase = createClient();
  const [user, generation] = await Promise.all([
    getUser(supabase),
    getSpecificGeneration(supabase, params.id),
  ]);

  if (!user) {
    return redirect('/signin');
  }

  return (
    <GenerationDetailPage generation={generation} />
  );
}
