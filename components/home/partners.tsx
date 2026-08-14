'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/section-heading';
import { useLanguage } from '@/components/language-provider';
import type { Partner } from '@/lib/types';

export function Partners({ partners }: { partners: Partner[] }) {
  const { t } = useLanguage();
  if (!partners.length) return null;

  return (
    <section className="section-padding">
      <div className="container-lux">
        <SectionHeading title={t('section.partners')} subtitle={t('section.partnersSub')} />

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
              className="card-lux p-6 flex items-center justify-center text-center"
            >
              <span className="font-display text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">
                {partner.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
