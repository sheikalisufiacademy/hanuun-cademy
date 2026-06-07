import { Video, Shield, CreditCard, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { features } from '../data';

const iconMap: { [key: string]: any } = {
  video: Video,
  shield: Shield,
  payments: CreditCard,
  analytics: TrendingUp,
};

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24 bg-white/75 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title and subtitle */}
        <div className="text-center mb-16 space-y-3">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="font-sans font-bold text-2xl sm:text-4xl text-primary"
          >
            Maxaad noo dooranaysaa? / Why Choose Us?
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-secondary mx-auto rounded-full" 
          />
        </div>

        {/* Features Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = iconMap[feature.iconName] || Shield;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-surface p-8 rounded-[24px] border border-outline-variant/15 flex flex-col hover:border-secondary hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              >
                {/* Icon Circle */}
                <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-6 transition-colors group-hover:bg-primary/10">
                  <Icon className="w-6 h-6 text-[#006b5f]" />
                </div>

                {/* Content */}
                <h3 className="font-sans font-extrabold text-lg text-primary mb-2">
                  {feature.titleSomali}
                  <span className="block text-xs font-semibold text-secondary font-mono tracking-wide mt-1 uppercase">
                    {feature.title}
                  </span>
                </h3>
                
                <p className="text-on-surface-variant text-sm font-sans leading-relaxed mt-2 flex-grow">
                  {feature.description}
                  <span className="block text-xs text-on-surface-variant/75 italic mt-2 border-t border-surface-container pt-2">
                    {feature.descriptionSomali}
                  </span>
                </p>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
