'use client';
import { motion } from 'framer-motion';

type Partner = { name: string; logo: string; caption?: string; size?: 'lg' };
type Group = { label?: string; partners: Partner[] };

type ProudPartnersProps = {
  data: {
    title: string;
    rows: { groups: Group[] }[];
  };
};

export default function ProudPartners({ data }: ProudPartnersProps) {
  return (
    <section
      id="proud-partners"
      aria-labelledby="proud-partners-heading"
      // Fades from the black of the agenda into the #22021d that Partner With Us starts on.
      className="relative overflow-hidden bg-[linear-gradient(to_bottom,#000_0%,#0f010d_35%,#22021d_100%)] px-4 py-16 text-white md:px-12 md:py-24"
    >
      {/* soft magenta glow behind the logos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[min(1000px,120%)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A32482]/15 blur-[120px]"
      />

      <motion.h2
        id="proud-partners-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative mb-12 text-center text-4xl font-normal tracking-tight md:mb-16 md:text-6xl"
      >
        {data.title}
      </motion.h2>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 md:gap-14">
        {data.rows.map((row, r) => (
          <div key={r} className="flex flex-col items-center gap-10 md:flex-row md:flex-wrap md:items-start md:justify-center md:gap-x-12 md:gap-y-10">
            {row.groups.map((group, g) => (
              <motion.div
                key={g}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4 }}
                className="flex w-full flex-col items-center md:w-auto"
              >
                {group.label && (
                  <h3 className="mb-4 text-center text-lg font-semibold text-[#d46ab0] md:mb-5 md:text-xl">
                    {group.label}
                  </h3>
                )}
                <ul className="flex w-full flex-wrap justify-center gap-3 md:w-auto md:gap-5">
                  {group.partners.map((p) => (
                    <li key={p.name} className="flex w-[calc(50%-6px)] max-w-[240px] flex-col items-center md:w-[240px]">
                      <div className="flex h-[92px] w-full items-center justify-center rounded-xl bg-white px-5 shadow-[0_10px_40px_-12px_rgba(163,36,130,0.45)] md:h-[124px] md:rounded-2xl md:px-8">
                        <img
                          src={p.logo}
                          alt={p.name}
                          loading="lazy"
                          className={`${p.size === 'lg' ? 'max-h-[66%]' : 'max-h-[46%]'} max-w-full object-contain`}
                        />
                      </div>
                      {p.caption && (
                        <p className="mt-3 text-center text-xs leading-snug text-white/75 md:text-sm">
                          {p.caption}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
