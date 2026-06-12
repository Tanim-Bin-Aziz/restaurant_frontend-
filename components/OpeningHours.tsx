"use client";

const hours = [
  ["Mon – Thu", "5PM – 10PM"],
  ["Friday", "5PM – 11PM"],
  ["Saturday", "5PM – 11PM"],
  ["Sunday", "4PM – 9PM"],
];

export function OpeningHours() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-4xl px-6">
        <p className="mb-6 text-center text-[11px] tracking-[0.45em] text-[#c9973a]">
          OPENING HOURS
        </p>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-[#f5ede0]">
          {hours.map(([day, time], index) => (
            <div key={day} className="flex items-center">
              <span className="whitespace-nowrap font-medium text-[#f5ede0]">
                {day}
              </span>

              <span className="mx-3 text-[#c9973a]/60">•</span>

              <span className="text-[#c9973a] font-medium">{time}</span>

              {index !== hours.length - 1 && (
                <span className="mx-4 text-[#c9973a]/30">|</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
