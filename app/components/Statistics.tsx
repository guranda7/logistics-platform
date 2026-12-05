
type StatisticsProps = {
  driversCount: number;
  availableDriversCount: number;
  destinationsCount: number;
};

export default function Statistics({
  driversCount,
  availableDriversCount,
  destinationsCount,
}: StatisticsProps) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      {/* STATISTICS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-8 rounded-xl border">
          <p className="text-slate-500 mb-3">
            რეგისტრირებული მძღოლები
          </p>
          <h3 className="text-3xl font-bold text-slate-900">
            {driversCount}
          </h3>
        </div>

        <div className="bg-white p-8 rounded-xl border">
          <p className="text-slate-500 mb-3">
            თავისუფალი ტრანსპორტი
          </p>
          <h3 className="text-3xl font-bold text-slate-900">
            {availableDriversCount}
          </h3>
        </div>

        <div className="bg-white p-8 rounded-xl border">
          <p className="text-slate-500 mb-3">
            სატრანსპორტო მიმართულებები
          </p>
          <h3 className="text-3xl font-bold text-slate-900">
            {destinationsCount}
          </h3>
        </div>

      </div>
    </section>
  );
}
