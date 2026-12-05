
type HeroProps = {
  from: string;
  setFrom: (value: string) => void;
  to: string;
  setTo: (value: string) => void;
  message: string;
  setMessage: (value: string) => void;
};

export default function Hero({
  from,
  setFrom,
  to,
  setTo,
  message,
  setMessage,
}: HeroProps) {
  return (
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
    </section>
  );
}
