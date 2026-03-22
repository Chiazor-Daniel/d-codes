export default function Logo() {
  return (
    <div className="text-center relative flex flex-col items-center">
      <h1 className="font-righteous text-[5rem] md:text-[4rem] sm:text-[3rem] font-normal text-text-primary tracking-[0.02em] m-0 lowercase">
        vidsolve
      </h1>
      {/* Brush stroke with gentle curve in middle */}
      <svg 
        className="w-[105%] h-[14px] sm:h-[10px] mt-[-8px] sm:mt-[-6px] " 
        viewBox="0 0 200 20" 
        preserveAspectRatio="none"
      >
        <path 
          d="M4 10 C30 12, 60 14, 100 8 C140 2, 170 6, 196 10" 
          stroke="var(--accent-primary)" 
          strokeWidth="6" 
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}
