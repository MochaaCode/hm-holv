import { faqData, tipsData } from "@/data/tipsFaq";
import { Entry, EntryList, PageHeader, Section } from "@/components/kit";

export default function TipsFaqPage() {
  return (
    <div className="space-y-14">
      <PageHeader title="Tips & FAQ">
        Strategi dari pemain berpengalaman, trik awal permainan, dan jawaban atas pertanyaan yang
        sering muncul.
      </PageHeader>

      <Section title="Tips">
        <EntryList>
          {tipsData.map((tip) => (
            <Entry key={tip.title} title={tip.title}>
              <p>{tip.description}</p>
            </Entry>
          ))}
        </EntryList>
      </Section>

      <Section title="Pertanyaan umum">
        <EntryList>
          {faqData.map((faq) => (
            <Entry key={faq.question} title={faq.question}>
              <p>{faq.answer}</p>
            </Entry>
          ))}
        </EntryList>
      </Section>
    </div>
  );
}
