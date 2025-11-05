import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const FAQ = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [expandedIndex, setExpandedIndex] = useState(null);

  const faqs = [
    {
      question: 'كيف أضيف LINA Bot إلى مجموعتي؟',
      answer: 'يمكنك إضافة LINA Bot بسهولة من خلال الضغط على زر "جرّب البوت الآن" واتباع الخطوات البسيطة. سيتم إضافة البوت تلقائياً إلى مجموعتك.',
    },
    {
      question: 'هل البوت آمن وموثوق؟',
      answer: 'نعم، LINA Bot مصمم بأعلى معايير الأمان والخصوصية. نحن نستخدم تشفير قوي ولا نجمع أي بيانات شخصية غير ضرورية.',
    },
    {
      question: 'ما هي المميزات الرئيسية للبوت؟',
      answer: 'يتضمن البوت مميزات متعددة منها: إدارة المجموعات، ألعاب ترفيهية، ذكاء اصطناعي متقدم، وتصميم جميل وسهل الاستخدام.',
    },
    {
      question: 'هل هناك نسخة مدفوعة أم البوت مجاني؟',
      answer: 'LINA Bot مجاني بالكامل! جميع المميزات الأساسية متاحة مجاناً. قد نوفر خطط مميزة في المستقبل لكن الخدمة الأساسية ستبقى مجانية.',
    },
    {
      question: 'كيف أتواصل مع فريق الدعم؟',
      answer: 'يمكنك التواصل معنا من خلال عدة طرق: WhatsApp، البريد الإلكتروني، أو القناة الرسمية. فريقنا متاح 24/7 للمساعدة.',
    },
    {
      question: 'هل يمكنني تخصيص إعدادات البوت؟',
      answer: 'نعم، يمكنك تخصيص جميع إعدادات البوت حسب احتياجات مجموعتك. لديك تحكم كامل على الأوامر والمميزات.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section ref={ref} className="py-20 px-4 bg-dark relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-10"
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              الأسئلة الشائعة
            </span>
          </h2>
          <p className="text-light/70 text-lg">
            إجابات على أكثر الأسئلة التي يطرحها المستخدمون
          </p>
        </motion.div>

        {/* FAQ items */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              <motion.button
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="w-full p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md hover:border-accent/50 transition-smooth text-left"
                whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-light pr-8">
                    {faq.question}
                  </h3>
                  <motion.div
                    animate={{
                      rotate: expandedIndex === index ? 180 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown
                      className="w-5 h-5 text-accent"
                      strokeWidth={3}
                    />
                  </motion.div>
                </div>
              </motion.button>

              {/* Answer */}
              <AnimatePresence>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-light/70 border-t border-white/10 bg-white/3">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 p-8 rounded-xl border border-accent/30 bg-gradient-to-r from-accent/10 to-primary/10 backdrop-blur-md text-center"
        >
          <h3 className="text-2xl font-semibold text-light mb-3">
            لم تجد إجابتك؟
          </h3>
          <p className="text-light/70 mb-6">
            تواصل معنا مباشرة وسنساعدك في أي استفسار
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-3 bg-gradient-to-r from-primary to-secondary rounded-lg font-semibold text-white transition-smooth neon-glow"
          >
            تواصل معنا الآن
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
