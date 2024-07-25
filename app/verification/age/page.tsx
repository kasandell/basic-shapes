import Logo from '@/components/icons/Logo';
import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  getAuthTypes,
  getViewTypes,
  getDefaultSignInView,
  getRedirectMethod
} from '@/utils/auth-helpers/settings';
import Card from '@/components/ui/Card';
import PasswordSignIn from '@/components/ui/AuthForms/PasswordSignIn';
import EmailSignIn from '@/components/ui/AuthForms/EmailSignIn';
import Separator from '@/components/ui/AuthForms/Separator';
import OauthSignIn from '@/components/ui/AuthForms/OauthSignIn';
import ForgotPassword from '@/components/ui/AuthForms/ForgotPassword';
import UpdatePassword from '@/components/ui/AuthForms/UpdatePassword';
import SignUp from '@/components/ui/AuthForms/Signup';
import VerifyAge from '@/components/ui/AuthForms/VerifyAge';
import { getAgeVerified, getUser } from '@/utils/supabase/queries';

export default async function Verification() {
  const viewTypes = getViewTypes();
  const redirectMethod = getRedirectMethod();
  // Declare 'viewProp' and initialize with the default value
  let viewProp: string;

  // Check if the user is already logged in and redirect to the account page if so
  const supabase = createClient();

  const [user, ageVerified] = await Promise.all([
    getUser(supabase),
    getAgeVerified(supabase),
  ]);


  if (!user) {
    return redirect('/signin')
  }

  if (ageVerified) {
    return redirect('/')
  }

  return (
    <div className="flex justify-center height-screen-helper">
      <div className="flex flex-col justify-between max-w-lg p-3 m-auto w-80 ">
        <div className="flex justify-center pb-12 ">
          <Logo width="64px" height="64px" />
        </div>
        <Card
          title="Verify Age"
        >
          <VerifyAge redirectMethod={redirectMethod} />
        </Card>
      </div>
    </div>
  );
}
