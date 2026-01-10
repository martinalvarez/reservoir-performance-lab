export default function Child2() {
  console.log("Child2 rendered");
  return (
    <div className="p-6 border border-rose-500/30 bg-rose-500/5 rounded-lg text-center">
      <p className="text-rose-400 font-medium">Child 2</p>
      <span className="text-[10px] text-rose-600 font-bold uppercase tracking-widest">
        Standard
      </span>
    </div>
  );
}
