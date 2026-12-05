/** Short titled facts: a list on phones, three columns on desktop. */
export function DetailGrid({ items }: { items: { title: string; body: string }[] }) {
  return (
    <dl className="mt-4 grid gap-x-10 border-t border-navy-800 lg:mt-8 lg:grid-cols-3 lg:gap-y-7 lg:border-t-0">
      {items.map((i) => (
        <div key={i.title} className="border-b border-line py-3.5 lg:border-b-0 lg:border-t lg:border-navy-800 lg:pb-0 lg:pt-4">
          <dt className="font-bold text-navy-800">{i.title}</dt>
          <dd className="text-[16px] text-muted">{i.body}</dd>
        </div>
      ))}
    </dl>
  );
}
