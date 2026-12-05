
type DriverFiltersProps = {
  filter: string;
  setFilter: (value: string) => void;
  vehicleFilter: string;
  setVehicleFilter: (value: string) => void;
  driverSearch: string;
  setDriverSearch: (value: string) => void;
};

export default function DriverFilters({
  filter,
  setFilter,
  vehicleFilter,
  setVehicleFilter,
  driverSearch,
  setDriverSearch,
}: DriverFiltersProps) {
  return (
    <div>
      {/* STATUS FILTERS */}
      <div className="flex flex-wrap gap-3 mb-6">

        <button
          onClick={() => setFilter("ყველა")}
          className={`px-5 py-2 rounded-lg font-medium ${
            filter === "ყველა"
              ? "bg-blue-600 text-white"
              : "bg-white border text-slate-700"
          }`}
        >
          ყველა
        </button>

        <button
          onClick={() => setFilter("თავისუფალია")}
          className={`px-5 py-2 rounded-lg font-medium ${
            filter === "თავისუფალია"
              ? "bg-blue-600 text-white"
              : "bg-white border text-slate-700"
          }`}
        >
          თავისუფალი
        </button>

        <button
          onClick={() => setFilter("დაკავებულია")}
          className={`px-5 py-2 rounded-lg font-medium ${
            filter === "დაკავებულია"
              ? "bg-blue-600 text-white"
              : "bg-white border text-slate-700"
          }`}
        >
          დაკავებული
        </button>

      </div>

      {/* VEHICLE TYPE FILTER */}
      <div className="mb-6 max-w-sm">

        <label className="block text-sm font-medium text-slate-700 mb-2">
          მანქანის ტიპი / Vehicle type
        </label>

        <select
          value={vehicleFilter}
          onChange={(e) => setVehicleFilter(e.target.value)}
          className="w-full border rounded-lg p-3 bg-white text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="ყველა">ყველა ტიპი</option>
          <option value="ტენტი">ტენტი</option>
          <option value="რეფრიჟერატორი">რეფრიჟერატორი</option>
          <option value="მეგა ტენტი">მეგა ტენტი</option>
        </select>

      </div>

      {/* DRIVER SEARCH */}
      <div className="mb-6 max-w-sm">

        <input
          type="text"
          value={driverSearch}
          onChange={(e) => setDriverSearch(e.target.value)}
          placeholder="მოძებნე სახელი, ქალაქი ან მიმართულება..."
          className="w-full border rounded-lg p-3 bg-white text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>
    </div>
  );
}
