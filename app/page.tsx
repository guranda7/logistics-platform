
"use client";

import { useState, useEffect } from "react";
import { drivers } from "./data/drivers";
import DriverCard from "./components/DriverCard";
import DriverFilters from "./components/DriverFilters";
import Statistics from "./components/Statistics";
import Header from "./components/Header";
import Hero from "./components/Hero";
import UserRoles from "./components/UserRoles";
export default function Home() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("ყველა");
  const [vehicleFilter, setVehicleFilter] = useState("ყველა");
  const [driverSearch, setDriverSearch] = useState("");
  const [today, setToday] = useState("");

  useEffect(() => {
    const now = new Date();

    const localDate = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");

    setToday(localDate);
  }, []);

  const filteredDrivers = drivers.filter((driver) => {
    const matchesStatus =
      filter === "ყველა" || driver.status === filter;

    const matchesVehicle =
      vehicleFilter === "ყველა" || driver.vehicle === vehicleFilter;

    const search = driverSearch.toLowerCase().trim();

    const matchesSearch =
      driver.name.toLowerCase().includes(search) ||
      driver.city.toLowerCase().includes(search) ||
      driver.direction.toLowerCase().includes(search) ||
      driver.vehicle.toLowerCase().includes(search);

    return matchesStatus && matchesVehicle && matchesSearch;
  });

  const availableDrivers = drivers.filter(
    (driver) => driver.status === "თავისუფალია"
  );

  const destinationsCount = new Set(
    drivers.map((driver) => driver.direction)
  ).size;

  return (
    <main className="min-h-screen bg-slate-50">

      <Header />

     <Hero
  from={from}
  setFrom={setFrom}
  to={to}
  setTo={setTo}
  message={message}
  setMessage={setMessage}
/>


<Statistics
  driversCount={drivers.length}
  availableDriversCount={availableDrivers.length}
  destinationsCount={destinationsCount}
/>

{/* DRIVERS LIST */}
<section
  id="drivers"
  className="max-w-7xl mx-auto px-6 py-16"
>
  <div className="mb-8">
    <h2 className="text-3xl font-bold text-slate-900">
      ხელმისაწვდომი მძღოლები
    </h2>

    <p className="text-slate-500 mt-2">
      Available Drivers
    </p>
  </div>

  <DriverFilters
    filter={filter}
    setFilter={setFilter}
    vehicleFilter={vehicleFilter}
    setVehicleFilter={setVehicleFilter}
    driverSearch={driverSearch}
    setDriverSearch={setDriverSearch}
  />

  <p className="text-slate-500 text-sm mb-4">
    მოიძებნა მძღოლი: {filteredDrivers.length}
  </p>

  {filteredDrivers.length > 0 ? (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {filteredDrivers.map((driver) => (
        <DriverCard
          key={driver.id}
          driver={driver}
          today={today}
        />
      ))}
    </div>
  ) : (
    <div className="bg-white border rounded-xl p-10 text-center">
      <h3 className="text-xl font-semibold text-slate-800">
        მძღოლები ვერ მოიძებნა
      </h3>

      <p className="text-slate-500 mt-2">
        შეცვალე ფილტრის პარამეტრები და სცადე თავიდან.
      </p>
    </div>
  )}
</section>


      <UserRoles />

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 text-center p-8">
        LOGISTICS © 2026
      </footer>

    </main>
  );
}
