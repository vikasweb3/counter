import { useState } from "react";

const App = () => {
  const [num, setNum] = useState(0);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-700">
      <div className="flex items-center gap-6 bg-white px-10 py-8 rounded-xl shadow-2xl">

        <button
          onClick={() => setNum(num + 1)}
          className="px-6 py-3 bg-green-500 text-white text-lg font-semibold rounded-lg hover:bg-green-600 active:scale-95 transition"
        >
          +
        </button>

        <span className="text-4xl font-bold text-gray-800 w-16 text-center">
          {num}
        </span>

        <button
          onClick={() => setNum(num - 1)}
          className="px-6 py-3 bg-red-500 text-white text-lg font-semibold rounded-lg hover:bg-red-600 active:scale-95 transition"
        >
          –
        </button>
        
        <button
          onClick={() => setNum(0)}
          className="px-6 py-3 bg-slate-500 text-white text-lg font-semibold rounded-lg
             hover:bg-slate-600 active:scale-95 transition"
        >
          Reset
        </button>

      </div>
    </div>
  );
};

export default App;
