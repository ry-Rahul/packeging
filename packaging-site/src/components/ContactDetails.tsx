import { contact } from "@/lib/content";

const link = "transition hover:text-brand";

export default function ContactDetails() {
  const rows = [
    { label: "Contact person", value: contact.person },
    {
      label: "Phone",
      value: contact.phones.map((p) => (
        <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className={`block ${link}`}>{p}</a>
      )),
    },
    { label: "Email", value: <a href={`mailto:${contact.email}`} className={link}>{contact.email}</a> },
    { label: "Website", value: <a href={`https://${contact.website}`} className={link}>{contact.website}</a> },
    { label: "Address", value: contact.address },
    { label: "Locations", value: contact.locations.join(", ") },
  ];

  return (
    <section className="container-x py-16 md:py-24">
      <h2 className="section-title">Connect With Us</h2>
      <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((r) => (
          <div key={r.label} className="border-l-4 border-brand pl-5">
            <dt className="text-sm font-medium uppercase tracking-wide text-ink/60">{r.label}</dt>
            <dd className="mt-2 break-words text-lg font-semibold text-ink">{r.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
