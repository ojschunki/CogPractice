import { ShieldIcon, ChartIcon, HeadsetIcon } from "../components/icons";

const values = [
  {
    icon: ShieldIcon,
    title: "Integrity First",
    text: "We believe trust is earned through transparency, not fine print.",
  },
  {
    icon: ChartIcon,
    title: "Built to Grow",
    text: "Every feature we ship is designed to help our customers build long-term financial health.",
  },
  {
    icon: HeadsetIcon,
    title: "People, Not Tickets",
    text: "Behind every account is a real person, and that's how we treat every conversation.",
  },
];

const goals = [
  "Expand fee-free banking access to underserved communities by 2027.",
  "Reach carbon-neutral operations across all branches and data centers.",
  "Cut average support response time to under two minutes.",
  "Launch financial literacy programs in partnership with local schools.",
];

function AboutPage() {
  return (
    <div>
      <section className="bg-[#234d35] px-6 py-16 text-center text-white">
        <h1 className="text-4xl font-bold">About BankUI</h1>
        <p className="mx-auto mt-4 max-w-2xl text-[#e7dcc4]">
          Founded on the idea that banking should be simple, fair, and built
          around the people who use it.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-2xl font-bold text-[#234d35]">Our Mission</h2>
        <p className="mt-3 max-w-3xl text-stone-600">
          BankUI exists to make everyday banking straightforward: clear
          balances, honest fees, and tools that make managing your money
          feel effortless rather than stressful.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {values.map(({ icon: IconComponent, title, text }) => (
            <div
              key={title}
              className="rounded-lg border border-[#d9c6a3] bg-white p-6"
            >
              <div className="text-[#234d35]">
                <IconComponent />
              </div>
              <h3 className="mt-3 font-semibold text-[#234d35]">{title}</h3>
              <p className="mt-2 text-sm text-stone-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[#d9c6a3] bg-[#faf6ee] px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-[#234d35]">
            Where We're Headed
          </h2>
          <ul className="mt-6 space-y-4">
            {goals.map((goal) => (
              <li key={goal} className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#234d35]" />
                <span className="text-stone-700">{goal}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-10 text-center text-sm text-stone-500">
        <p>
          BankUI is a demo banking application built to practice a full-stack
          setup: a Flask REST API backed by MongoDB, and a React frontend. It
          is not a real financial institution.
        </p>
      </section>
    </div>
  );
}

export default AboutPage;
