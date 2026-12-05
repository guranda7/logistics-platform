
type Driver = {
  id: number;
  name: string;
  city: string;
  vehicle: string;
  capacity: string;
  volume: string;
  length: string;
  width: string;
  height: string;
  country: string;
  direction: string;
  availableDate: string;
  status: string;
  documents: string[];
  documentExpiry: Record<string, string>;
};

type DriverCardProps = {
  driver: Driver;
  today: string;
};

export default function DriverCard({ driver, today }: DriverCardProps) {
  const getDocumentStatus = (date: string) => {
    if (!today) {
      return {
        label: "მოწმდება...",
        color: "text-slate-500 bg-slate-100",
      };
    }

    const currentDate = new Date(`${today}T00:00:00`);
    const expiryDate = new Date(`${date}T00:00:00`);

    const daysLeft = Math.ceil(
      (expiryDate.getTime() - currentDate.getTime()) /
      (1000 * 60 * 60 * 24)
    );

    if (daysLeft < 0) {
      return {
        label: "ვადაგასულია",
        color: "text-red-600 bg-red-50",
      };
    }

    if (daysLeft <= 30) {
      return {
        label: "ვადა იწურება",
        color: "text-orange-600 bg-orange-50",
      };
    }

    return {
      label: "მოქმედია",
      color: "text-green-600 bg-green-50",
    };
  };

  return (
    <div className="bg-white rounded-xl border p-6 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900 mb-4">
        {driver.name}
      </h3>

      <p className="text-slate-600 mb-2">ქვეყანა: {driver.country}</p>
      <p className="text-slate-600 mb-2">მდებარეობა: {driver.city}</p>
      <p className="text-slate-600 mb-2">მანქანა: {driver.vehicle}</p>
      <p className="text-slate-600 mb-2">ტვირთამწეობა: {driver.capacity}</p>
      <p className="text-slate-600 mb-2">მოცულობა: {driver.volume}</p>
      <p className="text-slate-600 mb-2">სიგრძე: {driver.length}</p>
      <p className="text-slate-600 mb-2">სიგანე: {driver.width}</p>
      <p className="text-slate-600 mb-2">სიმაღლე: {driver.height}</p>
      <p className="text-slate-600 mb-2">მიმართულება: {driver.direction}</p>

      <div className="mt-4">
        <p className="text-slate-700 font-semibold mb-2">
          დოკუმენტები:
        </p>

        <div className="flex flex-wrap gap-2">
          {driver.documents.map((document) => (
            <span
              key={document}
              className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm"
            >
              {document}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <p className="text-slate-700 font-semibold mb-2">
          დოკუმენტების ვადები:
        </p>

        {Object.entries(driver.documentExpiry).map(([document, date]) => {
          const status = getDocumentStatus(date);

          return (
            <div
              key={document}
              className="flex justify-between items-center gap-2 mb-2"
            >
              <span className="text-sm text-slate-600">
                {document}: {date}
              </span>

              <span className={`text-xs px-2 py-1 rounded-full ${status.color}`}>
                {status.label}
              </span>
            </div>
          );
        })}
      </div>

      <p className="text-slate-600 mb-4">
        თავისუფალი იქნება: {driver.availableDate}
      </p>

      <span
        className={`text-sm font-semibold ${
          driver.status === "თავისუფალია"
            ? "text-green-600 bg-green-50"
            : "text-red-600 bg-red-50"
        } px-3 py-1 rounded-full`}
      >
        {driver.status}
      </span>
    </div>
  );
}
