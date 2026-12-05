
export default function Header() {
  return (
    <header className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        <h1 className="text-2xl font-bold tracking-wider">
          LOGISTICS
        </h1>

        <nav className="hidden md:flex gap-8 text-sm">
          <a href="#" className="hover:text-blue-400">მთავარი</a>
          <a href="#drivers" className="hover:text-blue-400">მძღოლები</a>
          <a href="#loads" className="hover:text-blue-400">ტვირთები</a>
        </nav>

        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-300">KA | EN</span>
          <a
            href="#login"
            className="bg-blue-600 px-5 py-2 rounded-lg text-sm hover:bg-blue-700"
          >
            შესვლა
          </a>
        </div>

      </div>
    </header>
  );
}
