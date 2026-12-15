import { jobsData } from "@/data/jobs";
import { Entry, EntryList, Facts, PageHeader, Tag } from "@/components/kit";

export default function JobsPage() {
  return (
    <div className="space-y-10">
      <PageHeader title="Kerja paruh waktu">
        Cara tercepat mengumpulkan uang di awal permainan. Beberapa pekerjaan juga membuka akses
        gratis ke tambang dan area tebang kayu.
      </PageHeader>

      <EntryList>
        {jobsData.map((job) => (
          <Entry key={job.title} title={job.title} aside={<Tag tone="accent">{job.compensation}</Tag>}>
            <Facts
              items={[
                ["Lokasi", job.location],
                ["Waktu", job.time],
              ]}
            />
            <p>{job.notes}</p>
          </Entry>
        ))}
      </EntryList>
    </div>
  );
}
