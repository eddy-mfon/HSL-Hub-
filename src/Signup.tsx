import { useState } from 'react';
import Register from './Register';
import App from './App';
import SignupSidebar from "./components/signup/SignupSidebar";

function Signup() {
    const [step, setStep] = useState(1);
    const [showApp, setShowApp] = useState(false);
    
    // {step === 1 && <SignupStep />}
    // {step === 2 && <VerifyEmailStep />}
    // {step === 3 && <ProfileStep />}
    // {step === 4 && <FounderStep />}
    // {step === 5 && <FinalStep />}

  //Step 3: Complete your profile
  if (step === 3) {
    return <Register onContinue = {() => setStep(4)} />;
  }

  //Step 2: Verify Email
  if (step === 2) {
    return(
       <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl min-h-[600px] bg-white rounded-3xl shadow-lg overflow-hidden flex">

        {/* Left side with image */}
    <SignupSidebar step = {step}/>

        {/* Right side with login form */}
        <section className="w-full lg:w-1/2 flex items-center justify-center p-12">
          <div className="w-full max-w-md">
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight text-gray-900">
            Check your inbox
          </h2>

          <p className="mt-3 text-base sm:text-lg text-gray-500">
            We've sent a verification code to your email.
          </p>

          <div className="mt-8">
              <label
                htmlFor="verificationCode"
                className="block text-sm font-medium text-gray-700"
              >
                Verification Code
              </label>
                <div className = "mt-8 gap-3 flex">
                        <input
                type="text"
                id="verificationCode"
                maxLength={1}
                className="w-14 h-14 rounded-xl border border-gray-300 text-center text-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
              />

              <input
                type="text"
                id="verificationCode"
                maxLength={1}
                className="w-14 h-14 rounded-xl border border-gray-300 text-center text-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
              />

              <input
                type="text"
                id="verificationCode"
                maxLength={1}
                className="w-14 h-14 rounded-xl border border-gray-300 text-center text-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
              />

              <input
                type="text"
                id="verificationCode"
                maxLength={1}
                className="w-14 h-14 rounded-xl border border-gray-300 text-center text-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
              />
                </div>
            </div>

            <button
              type="button"
              onClick={() => setStep(3)}
              className="mt-6 w-full rounded-xl bg-black py-3 px-4 font-semibold text-white shadow-sm transition hover:bg-gray-800"
            >
              Verify Email
            </button>

            <p className="mt-6 text-center text-sm text-gray-500">
              Didn't receive the code?{" "}
              <button
                type="button"
                className="font-semibold text-black hover:underline"
              >
                Resend code
              </button>
            </p>

          </div>
        </section>

      </div>
    </main>
    );
  }

  //Go to Login
  if (showApp) {
    return <App />;
  }

  //Step 1: Account Creation
    return(
        <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl min-h-[600px] bg-white rounded-3xl shadow-lg overflow-hidden flex">

        <SignupSidebar step = {step}/>

        {/* Right side with login form */}
        <section className="w-full lg:w-1/2 flex items-center justify-center p-12">
          <div className="w-full max-w-md">

          <h2 className="mt-2 text-3xl sm:text-4xl font-bold leading-tight text-gray-900">
            Create your HSL account.
          </h2>

          <p className="mt-3 text-base text-gray-500">
              Join the community and start bringing your ideas to life.
            </p>

            {/* Google */}
            <button
              type="button"
              className="mt-6 w-full rounded-xl border border-gray-300 bg-white py-3 px-4 font-semibold text-gray-800 shadow-sm transition hover:bg-gray-50 flex items-center justify-center gap-2"
            >
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt="Google"
                className="w-5 h-5"
              />

              Sign up with Google
            </button>

            {/* Divider */}
            <div className="mt-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-gray-200" />

              <span className="text-xs text-gray-400">
                OR CONTINUE WITH EMAIL
              </span>

              <div className="h-px flex-1 bg-gray-200" />
            </div>

            <form className="mt-6">

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email Address
                </label>

                <input
                  type="email"
                  id="email"
                  placeholder="you@stu.cu.edu.ng"
                  className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm shadow-sm outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>

              {/* Password */}
              <div className="mt-5">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Password
                </label>

                <input
                  type="password"
                  id="password"
                  placeholder="At least 8 characters"
                  className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm shadow-sm outline-none focus:ring-2 focus:ring-gray-900"
                />

                <p className="mt-2 text-xs text-gray-400">
                  Use at least 8 characters with a mix of letters and numbers.
                </p>
              </div>

              {/* Confirm Password */}
              <div className="mt-5">
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-gray-700"
                >
                  Confirm Password
                </label>

                <input
                  type="password"
                  id="confirmPassword"
                  placeholder="Re-enter your password"
                  className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm shadow-sm outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>

              {/* Continue */}
              <button
                type="button"
                onClick={() => setStep(2)}
                className="mt-6 w-full rounded-xl bg-black py-3 px-4 font-semibold text-white transition hover:bg-gray-800"
              >
                Continue
              </button>

            </form>
 
          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{' '}
            <button type="button" className="font-semibold text-black hover:underline" onClick={() => setShowApp(true)}>
              Log in
            </button>
          </p>

          </div>
        </section>

      </div>
    </main>
    );
}

export default Signup;