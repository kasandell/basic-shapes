import { SupabaseClient } from '@supabase/supabase-js';
import { cache } from 'react';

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