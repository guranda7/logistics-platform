
export default function UserRoles() {
  return (
    <section className="max-w-7xl mx-auto px-6 pb-20">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* DRIVER SECTION */}
        <div
          id="driver-registration"
          className="bg-blue-50 p-10 rounded-2xl"
        >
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

        {/* DISPATCHER SECTION */}
        <div
          id="loads"
          className="bg-slate-200 p-10 rounded-2xl"
        >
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
  );
}
