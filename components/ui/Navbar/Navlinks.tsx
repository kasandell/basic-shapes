'use client';

import Link from 'next/link';
import { SignOut } from '@/utils/auth-helpers/server';
import { handleRequest } from '@/utils/auth-helpers/client';
import Logo from '@/components/icons/Logo';
import { usePathname, useRouter } from 'next/navigation';
import { getRedirectMethod } from '@/utils/auth-helpers/settings';
import s from './Navbar.module.css';
import GenerationCounter from '@/components/ui/GenerationCounter/generation-counter';

interface NavlinksProps {
  user?: any;
  credits?: number;
}

export default function Navlinks({ user, credits }: NavlinksProps) {
  const router = getRedirectMethod() === 'client' ? useRouter() : null;

  return (
    <div className="relative flex flex-row justify-between py-4 align-center md:py-6">
      <div className="flex items-center flex-1 space-x-4">
        <Link href="/" className={s.logo} aria-label="Logo">
          <Logo />
        </Link>
        {credits ? <GenerationCounter credits={credits} /> : <div></div>}
      </div>
      <div className="flex justify-end space-x-8">
        {user ? (
          <div className="flex flex-row">
            <nav className="ml-6 space-x-4 lg:block">
              {user && (
                <Link href="/generations" className={s.link}>
                  Generations
                </Link>
              )}

              {user && (
                <Link href="/account" className={s.link}>
                  Account
                </Link>
              )}

              {user && (
                <Link href="/pricing" className={s.link}>
                  Pricing
                </Link>
              )}
            </nav>
            <div className="pl-2">
              <form onSubmit={(e) => handleRequest(e, SignOut, router)}>
                <input type="hidden" name="pathName" value={usePathname()} />
                <button type="submit" className={s.link}>
                  Sign out
                </button>
              </form>
            </div>
          </div>
        ) : (
          <Link href="/signin" className={s.link}>
            Sign In
          </Link>
        )}
      </div>
    </div>
  );
}
