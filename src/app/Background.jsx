"use client";

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute w-[500px] h-[500px] bg-blue-500 rounded-full blur-3xl opacity-20 animate-pulse top-[-100px] left-[-100px]" />

      <div className="absolute w-[500px] h-[500px] bg-purple-500 rounded-full blur-3xl opacity-20 animate-pulse bottom-[-100px] right-[-100px]" />

      <div className="absolute w-[400px] h-[400px] bg-pink-500 rounded-full blur-3xl opacity-20 animate-pulse top-[30%] left-[40%]" />
    </div>
  );
}