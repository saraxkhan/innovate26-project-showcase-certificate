import { eventInfo } from "../data/content";

export default function EventInfo() {
  return (
    <section aria-labelledby="event" className="mt-5 rounded-3xl border border-line bg-white p-7 sm:p-10">
      <h2 id="event" className="mb-6 text-sm font-bold text-mute">Event Information</h2>
      <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {eventInfo.map((i) => (
          <div key={i.label}>
            <dt className="flex items-center gap-2 text-[0.78rem] font-medium text-mute">
              <span className={`h-2 w-2 rounded-sm ${i.color}`} />{i.label}
            </dt>
            <dd className="ml-4 text-[1.05rem] font-bold">{i.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
