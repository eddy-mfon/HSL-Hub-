import { useState } from "react";
import Signup from './Signup';

function App() {
  const [showSignup, setShowSignup] = useState(false);
  
  if (showSignup) {
    return <Signup />;
  }
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl min-h-[600px] bg-white rounded-3xl shadow-lg overflow-hidden flex">

        {/* Left side with image */}
    <section className="relative w-1/2 overflow-hidden">
        <img 
            src="/hsl-logo1.jpg"
            alt="Hebron Startup Lab logo"
            className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 p-10 text-white flex flex-col h-full">

        {/*HSL name*/}
        <h1 className="text-3xl font-bold">
          Hebron Startup Lab
        </h1>

        {/* Curved line*/}
        <svg 
          className="mt-3 w-[380px]"
          viewBox="0 0 400 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M5 25C100 5 200 5 338 18" 
            stroke="red" 
            strokeWidth="3" 
            strokeLinecap="round" 
          />
        </svg>

        {/* Motto*/}
        <div className="absolute bottom-8 right-8 text-right">
          <h2 className="text-4xl font-bold">
            ...Where Ideas
          <span className="block text-red-500">Come To Life.</span>
          </h2>

          <p className="mt-3 text-lg text-gray-300">
            A collaborative space for innovation, creativity and 
            <span className="block">growth.</span>
          </p>
        </div>
      </div>  
    </section>

        {/* Right side with login form */}
        <section className="w-full lg:w-1/2 flex items-center justify-center p-12">
          <div className="w-full max-w-md">
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight text-gray-900">
            Welcome<br />to<br />Hebron Startup Lab!
          </h2>

          <p className="mt-3 text-base sm:text-lg text-gray-500">
            Log in to your HSL account.
          </p>

          <form className="mt-8 sm:mt-8">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>

              <input
                type="email"
                id="email"
                className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm sm:text-base rounded-xl shadow-sm focus:ring-2 focus:ring-gray-200"
                placeholder="you@example.com"
              />
            </div>

            <div className="mt-5">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              
              <input
                type="password"
                id="password"
                className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:ring-2 focus:ring-gray-200"
                placeholder="Atleast 8 characters"
              />
            </div>

            <div className="mt-3 flex justify-end">
              <button type="button" className="text-sm font-medium text-gray-700 hover:text-black hover:underline">
                Forgot your password?
              </button>
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-black py-3 px-4 font-semibold text-white shadow-sm transition hover:bg-gray-800"
            >
              Log in
            </button>
          </form>
 
          <p className="mt-6 text-center text-sm text-gray-500">
            Don't have an account?{' '}
            <button type="button" className="font-semibold text-black hover:underline" onClick={() => setShowSignup(true)}>
              Sign up
            </button>
          </p>

          </div>
        </section>

      </div>
    </main>
  )
}

export default App;

// import Register from './Register';

// function App() {
//   return <Register />;
// }

// export default App;