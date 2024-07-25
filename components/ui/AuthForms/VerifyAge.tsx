'use client';

import Button from '@/components/ui/Button';
import React from 'react';
import Link from 'next/link';
import { redirectToPath, verifyAge } from '@/utils/auth-helpers/server';
import { handleRequest } from '@/utils/auth-helpers/client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface VerifyAgeProps {
  redirectMethod: string;
}

export default function VerifyAge({ redirectMethod }: VerifyAgeProps) {
  const router = redirectMethod === 'client' ? useRouter() : null;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkboxState, setCheckboxState] = useState(false);

  const setCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCheckboxState(e.target.checked)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    setIsSubmitting(true); // Disable the button while the request is being handled
    await handleRequest(e, verifyAge, router);
    setIsSubmitting(false);
  };

  const handleRedirect = async () => {
    if (router) {
      // If client-side router is provided, use it to redirect
      return router.push("/");
    } else {
      // Otherwise, redirect server-side
      return await redirectToPath("/");
    }
  }

  return (
    <div className="my-8">
      <form
        noValidate={true}
        className="mb-4"
        onSubmit={(e) => handleSubmit(e)}
      >
        <div className="grid gap-2">
          <div className="grid gap-1">
            <div className="flex items-center mb-4 mt-4">
              <label htmlFor="ageVerification" className="ms-2 text-md font-medium">
                <input id="ageVerification" type="checkbox" name="ageVerification" checked={checkboxState} onChange={setCheckbox} className="w-4 h-4 mr-2 rounded bg-zinc-800 text-zinc-200 focus:ring-none focus:ring-0 focus:ring-offset-0" />
                I certify that I am at least 18 years of age.
              </label>
            </div>
          </div>
          <Button
            variant="slim"
            type="submit"
            className="mt-1"
            loading={isSubmitting}
            disabled={!checkboxState}
          >
            Verify & Continue
          </Button>
        </div>
      </form>
    </div>
  );
}
