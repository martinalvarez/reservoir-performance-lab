import { memo } from "react";

const Child1 = memo(({ count }: { count: number }) => {
  console.log("Child1 rendered");
  return (
    <div className="p-6 border border-emerald-500/30 bg-emerald-500/5 rounded-lg text-center">
      <p className="text-emerald-400 font-medium">Child 1</p>
      <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">
        Memoized: {count}
      </span>
    </div>
  );
});

export default Child1;
