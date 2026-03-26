import { motion } from 'motion/react';
import { ShieldCheck, Award, Clock, Users } from 'lucide-react';

const badges = [
  { icon: ShieldCheck, label: '100% Compliance Rate', color: 'text-emerald-600' },
  { icon: Award, label: 'CA Certified Firm', color: 'text-brand-500' },
  { icon: Clock, label: '15+ Years Experience', color: 'text-blue-600' },
  { icon: Users, label: '5000+ Clients Served', color: 'text-brand-700' },
];

export function TrustBadges() {
  return (
    <section className="py-8 md:py-12 px-4 md:px-12 bg-white border-y border-brand-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center gap-3 group cursor-default"
            >
              <div className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-brand-50 flex items-center justify-center ${badge.color} group-hover:scale-110 transition-transform duration-300`}>
                <badge.icon className="w-6 h-6 md:w-7 md:h-7" strokeWidth={1.5} />
              </div>
              <span className="text-sm md:text-base font-medium text-brand-800 leading-tight">
                {badge.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
