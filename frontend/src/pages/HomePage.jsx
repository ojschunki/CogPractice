import { Link } from "react-router-dom";
import {
  ShieldIcon,
  ClockIcon,
  PercentIcon,
  HeadsetIcon,
  ChartIcon,
  MobileIcon,
} from "../components/icons";

const stats = [
  { label: "Customers Served", value: "2.4M+" },
  { label: "Assets Under Management", value: "$18.6B" },
  { label: "Years in Business", value: "27" },
  { label: "Customer Satisfaction", value: "98%" },
];

const promises = [
  {
    icon: ShieldIcon,
    title: "Bank-Grade Security",
    text: "Your accounts and data are protected by industry-standard encryption and continuous monitoring.",
  },
  {
    icon: ClockIcon,
    title: "24/7 Account Access",
    text: "Check balances, move money, and manage your accounts any time, from any device.",
  },
  {
    icon: PercentIcon,
    title: "No Hidden Fees",
    text: "Transparent pricing on every account. What we promise is what you get, in writing.",
  },
  {
    icon: HeadsetIcon,
    title: "Real Human Support",
    text: "Our support team is available around the clock to help with anything you need.",
  },
  {
    icon: ChartIcon,
    title: "Grow Your Savings",
    text: "Competitive rates designed to help your balance grow faster over time.",
  },
  {
    icon: MobileIcon,
    title: "Manage Anywhere",
    text: "A clean, simple experience for managing your money from your phone or desktop.",
  },
];

function HomePage() {
  return (
    <div>
      <section className="bg-[#234d35] px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-bold sm:text-5xl">
          Banking That Works For You
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-[#e7dcc4]">
          Simple, secure, and transparent banking. Manage your accounts,
          deposits, and withdrawals all in one place.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/login"
            className="rounded bg-white px-6 py-3 font-medium text-[#234d35] hover:bg-[#e7dcc4]"
          >
            Sign In
          </Link>
          <Link
            to="/about"
            className="rounded border border-white px-6 py-3 font-medium text-white hover:bg-white/10"
          >
            Learn More
          </Link>
        </div>
      </section>

      <section className="border-b border-[#d9c6a3] bg-[#faf6ee] px-6 py-12">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 text-center sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-bold text-[#234d35]">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-stone-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold text-[#234d35]">
          Our Promise To You
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-stone-600">
          Since day one, we've built BankUI around a simple idea: banking
          should be easy to understand and easy to trust.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {promises.map(({ icon: IconComponent, title, text }) => (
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

      <section className="bg-[#234d35] px-6 py-16 text-center text-white">
        <h2 className="text-2xl font-bold">Ready to get started?</h2>
        <p className="mt-2 text-[#e7dcc4]">
          Sign in to manage your account, or contact us to learn more.
        </p>
        <Link
          to="/login"
          className="mt-6 inline-block rounded bg-white px-6 py-3 font-medium text-[#234d35] hover:bg-[#e7dcc4]"
        >
          Sign In to Your Account
        </Link>
      </section>
    </div>
  );
}

export default HomePage;
