// import {useState} from 'react';
type SignupSidebarProps = {
  step: number;
};


function SignupSidebar({ step }: SignupSidebarProps) {
    const stepTitles = [
  "CREATE YOUR ACCOUNT",
  "VERIFY YOUR EMAIL",
  "COMPLETE YOUR PROFILE",
  "FOUNDER INQUIRY",
  "FINAL STEP",
];

const currentStepTitle = stepTitles[step - 1];

 return(
    <section className="relative w-1/2 overflow-hidden">
        {/* Left side with image */}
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

        {/* Step progress */}
        <div className="absolute bottom-6 left-10 right-10">
        <p className="text-xs font-bold tracking-wide">
            STEP {step} OF 5 — {currentStepTitle}
        </p>

        <div className="mt-2 flex gap-1.5">
            {[1, 2, 3, 4, 5].map((item) => (
            <div
                key={item}
                className={`h-0.5 flex-1 rounded-full ${
                item <= step ? "bg-white" : "bg-white/30"
                }`}
            />
            ))}
        </div>
        </div>

      </div>  
    </section>
 );
}

export default SignupSidebar;