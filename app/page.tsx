
"use client";
import {useState} from "react"
export default function Home() {
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [message, setMessage] = useState("");
  return (
    <main className="min-h-screen bg-slate-50">

      {/* HEADER */}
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
            <a href="#login" className="bg-blue-600 px-5 py-2 rounded-lg text-sm hover:bg-blue-700">
              შესვლა
            </a>
          </div>

        </div>
      </header>

      {/* HERO */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24">

          <p className="text-blue-400 font-semibold text-sm mb-5">
            TRANSPORT & LOGISTICS PLATFORM
          </p>

          <h2 className="text-4xl md:text-6xl font-bold max-w-3xl leading-tight mb-6">
            იპოვე შენი შემდეგი მიმართულება.
          </h2>

          <p className="text-slate-300 text-lg mb-3">
            Find your next destination.
          </p>

          <p className="text-slate-400 max-w-xl mb-10">
            მძღოლები, თავისუფალი ტრანსპორტი და ტვირთები
            ერთ სივრცეში.
          </p>

          <div className="bg-white text-slate-900 rounded-2xl p-6 max-w-3xl">

            
<div className="bg-white text-slate-900 rounded-2xl p-6 max-w-3xl">

  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

    <div>
      <label className="block text-sm text-slate-500 mb-2">
        საიდან? / From
      </label>

      <input
        type="text"
        value={from}
        onChange={(e) => setFrom(e.target.value)}
        placeholder="მაგ. თბილისი"
        className="border rounded-lg p-4 w-full outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <div>
      <label className="block text-sm text-slate-500 mb-2">
        სად? / To
      </label>

      <input
        type="text"
        value={to}
        onChange={(e) => setTo(e.target.value)}
        placeholder="მაგ. სტამბოლი"
        className="border rounded-lg p-4 w-full outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

  </div>

  <button
    onClick={() => {
      if (!from.trim() || !to.trim()) {
        setMessage("გთხოვ, შეავსე ორივე ქალაქი.");
      } else {
        setMessage(`ვეძებთ ტრანსპორტს: ${from} → ${to}`);
      }
    }}
    className="bg-blue-600 text-white w-full mt-5 py-4 rounded-lg font-semibold hover:bg-blue-700"
  >
    ძებნა / Search
  </button>

  {message && (
    <p className="mt-4 text-blue-700 font-medium">
      {message}
    </p>
  )}

</div>


          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white p-8 rounded-xl border">
            <p className="text-slate-500 mb-3">რეგისტრირებული მძღოლები</p>
            <h3 className="text-3xl font-bold text-slate-900">Drivers</h3>
          </div>

          <div className="bg-white p-8 rounded-xl border">
            <p className="text-slate-500 mb-3">თავისუფალი ტრანსპორტი</p>
            <h3 className="text-3xl font-bold text-slate-900">Available Trucks</h3>
          </div>

          <div className="bg-white p-8 rounded-xl border">
            <p className="text-slate-500 mb-3">სატრანსპორტო მიმართულებები</p>
            <h3 className="text-3xl font-bold text-slate-900">Destinations</h3>
          </div>

        </div>
      </section>

      {/* DRIVERS AND LOADS */}
      <section className="max-w-7xl mx-auto px-6 pb-20">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div id="drivers" className="bg-blue-50 p-10 rounded-2xl">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              მძღოლებისთვის / For Drivers
            </h3>
            <p className="text-slate-600 mb-6">
              მართე შენი პროფილი, მიუთითე თავისუფალი დრო
              და სასურველი მიმართულება.
            </p>
            <a href="#login" className="text-blue-700 font-semibold">
              რეგისტრაცია →
            </a>
          </div>

          <div id="loads" className="bg-slate-200 p-10 rounded-2xl">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              დისპეტჩერებისთვის / For Dispatchers
            </h3>
            <p className="text-slate-600 mb-6">
              მოძებნე შესაბამისი ტრანსპორტი და გაუგზავნე
              მძღოლებს ტვირთის შეთავაზება.
            </p>
            <a href="#login" className="text-blue-700 font-semibold">
              შესვლა →
            </a>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 text-center p-8">
        LOGISTICS © 2026
      </footer>

    </main>
  );
}
