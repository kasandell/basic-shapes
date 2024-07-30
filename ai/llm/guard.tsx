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
import { createServerClient } from '@supabase/ssr';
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
    await chargeCredit(input, JSON.stringify(output));
    return component;
  } catch (error) {
    if (error instanceof SanitizationError) {
      // should charge users credits for being pain in my assholes
      await chargeCredit(input, undefined);
      return redirect(getErrorRedirect("/", "Input error", "Something went wrong"))
      //throw error;
    }
    return redirect(getErrorRedirect("/", "Unknown error", "Something went wrong"))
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
  await insertGenerationHistory(user, prompt, output);
}

async function zeroCredits() {
  const supabase = createClient();
  const user = await getUser(supabase);
  if (!user) {
    throw new Error('Unable to get user');
  }
  await updateGenerationCredits(user, 0, undefined);
}