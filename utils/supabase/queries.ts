import { SupabaseClient } from '@supabase/supabase-js';
import { cache } from 'react';
import Generation from '@/types/generation';

export const getUser = cache(async (supabase: SupabaseClient) => {
  const {
    data: { user }
  } = await supabase.auth.getUser();
  return user;
});

export const getSubscription = cache(async (supabase: SupabaseClient) => {
  const { data: subscription, error } = await supabase
    .from('subscriptions')
    .select('*, prices(*, products(*))')
    .in('status', ['trialing', 'active'])
    .maybeSingle();

  return subscription;
});

export const getProducts = cache(async (supabase: SupabaseClient) => {
  const { data: products, error } = await supabase
    .from('products')
    .select('*, prices(*)')
    .eq('active', true)
    .eq('prices.active', true)
    .order('metadata->index')
    .order('unit_amount', { referencedTable: 'prices' });

  return products;
});

export const getGenerationHistory = async (supabase: SupabaseClient) => {
  const { data: generations, error } = await supabase
    .from('generation_history')
    .select('public_id, prompt, output, dt_created')
    .order('dt_created', {ascending: false})

  const generationsTyped: Generation[] = generations || [];
  return generationsTyped;
};

export const getSpecificGeneration= cache(async (supabase: SupabaseClient, id: string) => {
  const { data: generation, error } = await supabase
    .from('generation_history')
    .select('public_id, prompt, output, dt_created')
    .eq('public_id', id)
    .single();

  // @ts-ignore
  const generationTyped: Generation = generation || {};
  return generationTyped;
});

export const getUserDetails = cache(async (supabase: SupabaseClient) => {
  const { data: userDetails } = await supabase
    .from('users')
    .select('*')
    .single();
  return userDetails;
});

// TODO: i need this to cache, but also to be able to invalidate that cache
export const getAgeVerified = async (supabase: SupabaseClient) => {
  const { data: ageVerified } = await supabase
    .from('users')
    .select('age_verified')
    .single();
  return ageVerified?.age_verified;
};

export const getGenerationCredits = async(supabase: SupabaseClient) => {
  const { data: count } = await supabase
    .from('generation_credits')
    .select('count')
    .single();
  return count?.count;
}