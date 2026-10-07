import { SectionHead } from "@/components/site/ui";

const FAQ = [
  {
    q: "Is it really free?",
    a: "Yes. There's no monthly or yearly fee for our education and community. If we ever launch a paid service, it will be clearly announced, optional, and offered only once we hold the required SEBI registration.",
  },
  {
    q: "Do I have to transfer money to you?",
    a: "Never. Your money stays in your own broker and demat account. We will never ask for a transfer, your login, your password or an OTP.",
  },
  {
    q: "Will you tell me which stocks to buy?",
    a: "No. We're not yet SEBI-registered, so we don't give buy/sell recommendations on specific stocks. We teach the risk rules and thinking that help you decide for yourself.",
  },
  {
    q: "Can you guarantee I won't lose money?",
    a: "No one can. Markets carry risk and losses are part of trading. Good risk management keeps losses small and survivable. It can't make them disappear.",
  },
  {
    q: "What do I get when I join?",
    a: "The Saturday Risk Clinic, the Mistake of the Week on WhatsApp, all our free tools, and invites to city meetups. All free.",
  },
  {
    q: "I'm brand new to markets. Is this for me?",
    a: "Especially for you. The best time to learn risk management is before your first big loss.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-bg py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHead
          eyebrow="Questions"
          title="Straight answers."
          lede="Still unsure? Bring your question to the Saturday Risk Clinic."
        />
        <div className="border-t border-line">
          {FAQ.map((item, i) => (
            <details key={item.q} name="faq" open={i === 0} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <span className="font-display text-lg font-bold tracking-tight sm:text-xl">{item.q}</span>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-ink transition-all group-open:rotate-45 group-open:bg-brand group-open:text-white"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
