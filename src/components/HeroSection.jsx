import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const buttonHoverVariants = {
    hover: {
      scale: 1.05,
      boxShadow: '0 0 20px rgba(122, 95, 255, 0.6)',
    },
  };

  return (
    <section className="min-h-screen gradient-bg relative overflow-hidden flex items-center justify-center">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
        />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 container mx-auto px-4 py-20 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main heading */}
        <motion.div variants={itemVariants} className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              مرحبًا بك في LINA Bot
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-light/80 max-w-2xl mx-auto">
            الذكاء الممتع في كل مجموعة
          </p>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-lg text-light/70 max-w-2xl mx-auto mb-12"
        >
          بوت ذكي متعدد المميزات يجمع بين الذكاء الاصطناعي والتصميم الجميل لتجربة فريدة في مجموعتك
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col md:flex-row gap-6 justify-center items-center mb-16"
        >
          <motion.button
            variants={buttonHoverVariants}
            whileHover="hover"
            className="px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-lg font-semibold text-white flex items-center gap-2 transition-smooth neon-glow"
          >
            <span>تسجيل الدخول</span>
            <ArrowRight size={20} />
          </motion.button>

          <motion.button
            variants={buttonHoverVariants}
            whileHover="hover"
            className="px-8 py-4 border-2 border-accent text-accent rounded-lg font-semibold hover:bg-accent/10 transition-smooth flex items-center gap-2"
          >
            <Zap size={20} />
            <span>جرّب البوت الآن</span>
          </motion.button>
        </motion.div>

        {/* Feature highlights */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {[
            { icon: '⚙️', text: 'تحكم سهل' },
            { icon: '🎮', text: 'ألعاب ممتعة' },
            { icon: '💖', text: 'تصميم جميل' },
          ].map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="p-4 rounded-lg bg-white/5 backdrop-blur-md border border-white/10 hover:border-accent/50 transition-smooth"
            >
              <div className="text-3xl mb-2">{feature.icon}</div>
              <p className="text-light/80">{feature.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-accent rounded-full flex justify-center">
          <motion.div
            className="w-1 h-2 bg-accent rounded-full mt-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
