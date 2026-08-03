import { PhoneIcon, MailIcon, LocationIcon, ClockIcon } from "../components/icons";

const contactCards = [
  {
    icon: PhoneIcon,
    title: "Call Us",
    lines: ["1-800-555-0199", "Toll-free, nationwide"],
  },
  {
    icon: MailIcon,
    title: "Email",
    lines: ["support@bankui.example", "We reply within 1 business day"],
  },
  {
    icon: LocationIcon,
    title: "Headquarters",
    lines: ["500 Market Street", "Suite 200, Springfield"],
  },
  {
    icon: ClockIcon,
    title: "Support Hours",
    lines: ["24/7 online support", "Branches: Mon–Fri, 9am–6pm"],
  },
];

function ContactPage() {
  return (
    <div>
      <section className="bg-[#234d35] px-6 py-16 text-center text-white">
        <h1 className="text-4xl font-bold">Get in Touch</h1>
        <p className="mx-auto mt-4 max-w-2xl text-[#e7dcc4]">
          Questions about your account, or just want to talk to a person?
          We're here to help.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-2">
          {contactCards.map(({ icon: IconComponent, title, lines }) => (
            <div
              key={title}
              className="flex items-start gap-4 rounded-lg border border-[#d9c6a3] bg-white p-6"
            >
              <div className="text-[#234d35]">
                <IconComponent />
              </div>
              <div>
                <h3 className="font-semibold text-[#234d35]">{title}</h3>
                {lines.map((line) => (
                  <p key={line} className="mt-1 text-sm text-stone-600">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
