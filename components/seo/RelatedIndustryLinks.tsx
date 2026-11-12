import Link from 'next/link'

type RelatedIndustryLink = {
  href: string
  label: string
  description: string
}

type RelatedIndustryLinksProps = {
  title: string
  intro: string
  links: RelatedIndustryLink[]
}

export default function RelatedIndustryLinks({
  title,
  intro,
  links,
}: RelatedIndustryLinksProps) {
  return (
    <section className="section-container pt-2">
      <div className="border-t border-[#E3E3DE] pt-10">
        <h2 className="section-title">{title}</h2>
        <p className="mt-3 max-w-3xl text-lg muted-text">{intro}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group rounded-xl border border-[#E3E3DE] bg-white p-5 hover:border-[#1E4D2B]"
            >
              <h3 className="text-xl text-[#1A1A1A]">{link.label}</h3>
              <p className="mt-2 text-[#3D3D39]">{link.description}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#1E4D2B]">
                View
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
