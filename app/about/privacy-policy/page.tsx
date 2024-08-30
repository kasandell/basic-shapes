import React from 'react';
import Link from 'next/link';


export default async function PrivacyPolicy() {
  return (
    <section className="bg-black">
      <div className="flex flex-col space-y-12 items-center justify-center max-w-6xl px-4 py-8 mx-auto sm:py-24 sm:px-6 lg:px-8">
        <div className="sm:flex sm:flex-col sm:align-center justify-start items-start">
          <h1 className="text-3xl font-bold mb-6">Basic Shapes Privacy Policy</h1>

          <div className="mb-4">
            <p className="text-sm text-gray-600">Effective Date: August 18, 2024</p>
            <p className="text-sm text-gray-600">Last Modified: August 18, 2024</p>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold mt-8 mb-4">1. Introduction</h2>
            <p>
              Basic Shapes (the "App") is a web application developed by Sandell Enterprises, LLC ("We/Us") that
              allows you ("Users") to design synthesizers ("synthesizer(s)/synth(s)") with Artificial Intelligence
              ("AI").
              The app interfaces with any number of Artificial Intelligence providers to design synthesizers, including,
              but not limited to Anthropic and OpenApi, and Stripe ("Payment Processor") to process subscriptions
              and other payments.
            </p>
            <p>
              We take Users' privacy seriously. We know that Users care how their information is used and shared. The
              App's privacy policy (the "Policy") describes how the App collects, uses, and shares Users' personal
              information through the App's web application and related features. By using or accessing the App in any
              manner, Users accept these practices and policies, and Users agree to the App's collection, use, and
              sharing of their information as described in the Policy.
            </p>
            <p>
              The App may update the Policy at any time, without prior notice. The date of last modification will be
              posted at the beginning of the Policy, and We may provide notice via the App that the Policy has
              changed. By continuing to use the App, Users agree to any modifications to the Policy. Notice will be
              provided via the Apple App Store page.
            </p>
            <p>
              Unless otherwise indicated, all terms have the same definitions as those in the the App's <Link className="text-blue-500" href="/about/terms-of-service">Terms of
              Service</Link>, the agreement that governs Users' access to the Services.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">2. Information We Process</h2>
            <p>
              We believe in processing only the minimum information needed to operate the App and for Users to
              enjoy a positive user experience. We do not routinely access information that Users generate via the App.
              When Users use the App, only the following information is sent to us:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Information Processed On Sign Up</strong> – Once the User signs up for the App, we collect basic
                profile
                information from Google, if signing up through OAuth, including their name, email, and avatar
                profile URL. If signing up directly on our site, we collect Users' names, emails, and a securely
                stored password. We do not sell this information.
              </li>
              <li>
                <strong>Information Processed On Purchase</strong> - Once users purchase a subscription plan through
                Stripe, we
                collect a reference to this subscription to accurately update their experience in the app. Any
                billing details are stored securely with the Payment Processor.
              </li>
              <li>
                <strong>Communications with the App</strong> – If Users contact Us, the App may retain a record of that
                communication and its content.
              </li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4">3. Synthesizer Generations</h2>
            <p>
              The App allows Users to generate usable synthesizer patches for music production with assistance from
              an Artificial Intelligence agent. As such, by using the App, users agree to adhere to relevant Terms and
              Conditions imposed by the model providers, namely Anthropic and OpenAI, specifically around
              offensive, blasphemous, or dangerous content, and violations of these policies. Users agree to adhere to
              these Terms, and release Sandell Enterprises, LLC. from any liability to these terms on their behalf. The
              App is not responsible for anything Users choose to generate in the App that may be offensive,
              blasphemous, infringing, or in violation of other terms.
            </p>
            <p>
              Users grant the App full ownership of any generated works made through the App, which the App may
              use for internal testing and training, and training and improvements of the underlying generation
              models. The App will not use these generations for mass production. Users also grant the app the right
              to store these generated works.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">5. Information Shared with or Available to Third Parties</h2>
            <p>
              Users' names and payment information is collected by the Payment Processor upon purchasing,
              updating, or cancelling any subscription plan. By using the App, Users release the App from any liability
              should the Payment Processor misuse or expose their information in any way.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">6. Purchase Finality</h2>
            <p>
              All purchases made through the App are final. Users may contact the App should they feel that there is a
              mistake, but by using the app, Users agree that the app is not liable for any accidental or fraudulent
              purchases. Users also agree to not act fraudulently with purchases made on the app, such as Chargeback
              fraud. Users identified having violated these terms will have their accounts deactivated. Users who
              cancel a subscription will have the availability to use the App until the end of their current
              subscription
              period.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">7. How We Use Information</h2>
            <p>
              We may use the information collected in order to operate, develop, research, modify, and improve the
              App and any other related services. This may include using Users' information to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide Services that Users request</li>
              <li>
                Maintain a record of any information Users share with the App and communications Users send
                to the App
              </li>
              <li>Provide administrative notices applicable to Users' use of the App</li>
              <li>Respond to Users' questions and comments and provide support</li>
              <li>Analyze trends in statistics regarding installations of the App</li>
              <li>
                Protect against and prevent infringement, unauthorized use and access of the App, and claims
                and other liabilities
              </li>
              <li>Analyze crash reports and diagnostic logs to improve the App</li>
              <li>Enforce the App's Terms of Service and this Policy</li>
              <li>
                Comply with applicable legal requirements, court orders, legal proceedings, and document
                requests
              </li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4">8. Children Under 18 Years of Age</h2>
            <p>
              Children under the age of 18 are not permitted to use, access, or register for the App in any way. The
              App does not knowingly collect or solicit information from anyone under the age of 18.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">9. Changes to This Policy</h2>
            <p>
              If We decide to change this Policy, We will post those changes through an Apple App Store update. If we
              make material changes to how the App treats Users' personal information, we will notify Users through a
              notice on the Services in the App Store. The effective date of the current version will be posted at the
              top of this Policy. Please check this website periodically for updates as such modifications may affect
              Users' ability to use, access, or interact with the App.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">10. Contact Us</h2>
            <p>
              If Users have any questions about this Policy, they should contact <Link className="text-blue-500" href="mailto:support@sandell.enterprises">support@sandell.enterprises</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
