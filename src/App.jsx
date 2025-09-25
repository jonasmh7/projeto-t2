const App = () => {
return (
  <main className="min-h-dvh grid place-items-certer bg-slate-50">
    <h1 className="text-3xl font-bold text-slate-800">
      hello tailwind + react!
    </h1>

    <div className="container mx-auto p-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <div className="rouded-2x1 border p-4 bg-slate-400 text-neutral-50 sadow-sm">card A</div>
      <div className="rouded-2x1 border p-4 bg-slate-400 text-neutral-50 sadow-sm">card B</div>
      <div className="rouded-2x1 border p-4 bg-slate-400 text-neutral-50 sadow-sm">card C</div>
    </div>

    <a href="#" className="incline-block px-4 py-2 rouded-lg border hover:bg-slate-100 focus:ring-2 focust:ring-blue-500">
      link em foco
      </a> 
  </main>

);
}

export default App