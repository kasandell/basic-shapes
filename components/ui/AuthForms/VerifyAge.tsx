'use client';

import Button from '@/components/ui/Button';
import React from 'react';
import Link from 'next/link';
import { verifyAge } from '@/utils/auth-helpers/server';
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
  const [termsCheckboxState, setTermsCheckboxState] = useState(false);

  const setTermsCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTermsCheckboxState(e.target.checked)
  }

  const setCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCheckboxState(e.target.checked)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    setIsSubmitting(true); // Disable the button while the request is being handled
    await handleRequest(e, verifyAge, router);
    setIsSubmitting(false);
  };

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
                <input id="ageVerification" type="checkbox" name="ageVerification" checked={checkboxState}
                       onChange={setCheckbox}
                       className="w-4 h-4 mr-2 rounded bg-zinc-800 text-zinc-200 focus:ring-none focus:ring-0 focus:ring-offset-0" />
                I certify that I am at least 18 years of age.
              </label>
            </div>

            <div className="flex items-center mb-4 mt-4">
              <label htmlFor="termsVerification" className="ms-2 text-md font-medium">
                <input id="termsVerification" type="checkbox" name="termsVerification" checked={termsCheckboxState}
                       onChange={setTermsCheckbox}
                       className="w-4 h-4 mr-2 rounded bg-zinc-800 text-zinc-200 focus:ring-none focus:ring-0 focus:ring-offset-0" />
                I certify that I have read and agree to the <Link className="text-blue-400" href="/about/privacy-policy">Privacy Policy</Link> and <Link className="text-blue-400" href="/about/terms-of-service">Terms of Service</Link>
              </label>
            </div>
          </div>
          <Button
            variant="slim"
            type="submit"
            className="mt-1"
            loading={isSubmitting}
            disabled={!checkboxState || !termsCheckboxState}
          >
            Verify & Continue
          </Button>
        </div>
      </form>
    </div>
  );
}
