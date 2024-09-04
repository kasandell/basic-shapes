"use server"
import { SynthType } from '@/constants/synth-type';
import { getGenerationCredits, getUser } from '@/utils/supabase/queries';
import { createClient } from '@/utils/supabase/server';
import { InsufficientCreditsException, SanitizationError } from '@/ai/llm/exception';
import run from '@/ai/llm/agent';
import {
  decreaseGenerationCount,
  getGenerationCreditsExpiredAdmin,
  insertGenerationHistory,
  updateGenerationCredits
} from '@/utils/supabase/admin';
import { redirect } from 'next/navigation';
import { getErrorRedirect } from '@/utils/helpers';
import { Json } from '@/types_db';
import { DownloadSimple } from '@phosphor-icons/react/dist/ssr/DownloadSimple';

export default async function guardedRun(input: string, synthType: SynthType) {
  const supabase = createClient();
  let credits = await getGenerationCredits(supabase);
  let creditsExpired = await getGenerationCreditsExpiredAdmin();
  if (credits <= 0) {
    return redirect(getErrorRedirect("/", ":/", "You do not have enough credits"))
    //throw new InsufficientCreditsException("user does not have enough credits")
  }
  if (creditsExpired) {
    //await zeroCredits();
    return redirect(getErrorRedirect("/", ":/", "Your credits are expired"))
    //throw new InsufficientCreditsException("user does not have enough credits")
  }

  var runOutput: JSX.Element;
  try {
    const {output, component} = await run(input, synthType);
    const publicId = await chargeCredit(input, JSON.stringify(output));
    return (
      <div className="w-full h-full p-2">
        <div className="flex flex-col inline-block h-full">
          <div className="flex items-center justify-center py-2 w-full h-full">
            <a href={`/api/vital/${publicId}/`} >
              <span className="flex flex-row font-semibold text-zinc-800 text-2xl rounded-lg border border-zinc-600 bg-white m-2 p-2 px-10 uppercase hover:bg-zinc-800 hover:text-white focus:border-transparent">
                <DownloadSimple size={32} />
                <span className="pl-2">
                Download Vital Approximation
                </span>
              </span>
            </a>
          </div>
          <div className="flex flex-col items-center justify-center w-full h-full pt-2">
            {component}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    if (error instanceof SanitizationError) {
      // should charge users credits for being pain in my assholes
      await chargeCredit(input, undefined);
      return redirect(getErrorRedirect('/', 'Input error', 'Something went wrong'));
      //throw error;
    }
    return redirect(getErrorRedirect('/', 'Unknown error', 'Something went wrong'));
    //throw error;
  }
}

async function chargeCredit(prompt: string, output: Json | undefined) {
  const supabase = createClient();
  const user = await getUser(supabase);
  if (!user) {
    throw new Error('Unable to get user');
  }
  await decreaseGenerationCount(user);
  return await insertGenerationHistory(user, prompt, output);
}

async function zeroCredits() {
  const supabase = createClient();
  const user = await getUser(supabase);
  if (!user) {
    throw new Error('Unable to get user');
  }
  await updateGenerationCredits(user, 0, undefined);
}
