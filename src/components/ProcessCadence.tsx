import { motion } from 'framer-motion';

const STEPS = [
  {
    num: '01',
    timing: 'DAY 1',
    title: 'Scope & Architecture',
    desc: 'Clarify user flows, AI touchpoints, data model, and exact launch timeline before writing line one.',
  },
  {
    num: '02',
    timing: '48 HOURS',
    title: 'Live Clickable Prototype',
    desc: 'Receive a real deployed preview link early to test interactions on both your phone and laptop.',
  },
  {
    num: '03',
    timing: 'BUILD PHASE',
    title: 'Engineering & QA',
    desc: 'Clean TypeScript + Python implementation verified for edge cases, speed, and zero layout overflow.',
  },
  {
    num: '04',
    timing: 'SHIP DAY',
    title: 'Production & Handover',
    desc: 'Zero-downtime deployment, custom domain setup, and clean source code documentation.',
  },
];

export function ProcessCadence() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-8 border-b border-black/10 bg-[#EAE6DE]/60">
      <div className="max-w-[1260px] mx-auto space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#FF3B00]">
              STUDIO CADENCE // HOW WE SHIP
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mt-1.5 text-[#111111]">
              From brief to{' '}
              <span className="font-serif-display italic font-normal text-[#FF3B00]">live URL</span> without friction.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.06, duration: 0.35 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl bg-[#F4F2ED] border border-black/10 p-5 space-y-3 hover:border-black/30 transition-colors"
            >
              <div className="flex items-center justify-between font-mono-label text-xs">
                <span className="font-bold text-[#FF3B00]">{step.num}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white border border-black/10 text-[10px] text-[#57534E]">
                  {step.timing}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#111111]">{step.title}</h3>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
