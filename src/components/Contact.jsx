import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Phone, MessageCircle, Globe, Mail, Send } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a server
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const contactMethods = [
    {
      icon: Phone,
      title: 'الدعم الفني',
      value: 'شادو',
      link: '#',
      color: 'from-primary to-secondary',
    },
    {
      icon: MessageCircle,
      title: 'رقم المطور',
      value: 'WhatsApp',
      link: 'https://wa.me/201501145599',
      color: 'from-secondary to-accent',
    },
    {
      icon: Globe,
      title: 'القناة الرسمية',
      value: '@LinaBot',
      link: '#',
      color: 'from-accent to-primary',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section ref={ref} className="py-20 px-4 bg-dark relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-secondary rounded-full mix-blend-multiply filter blur-3xl opacity-10"
          animate={{
            y: [0, 50, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              تواصل معنا
            </span>
          </h2>
          <p className="text-light/70 text-lg max-w-2xl mx-auto">
            لديك أسئلة أو تريد المساعدة؟ نحن هنا لمساعدتك
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact methods */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold mb-8 text-light">طرق التواصل</h3>

            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <motion.a
                  key={index}
                  href={method.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={itemVariants}
                  whileHover={{
                    scale: 1.05,
                    x: 10,
                  }}
                  className="group p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md hover:border-accent/50 transition-smooth cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <motion.div
                      className={`w-12 h-12 rounded-lg bg-gradient-to-r ${method.color} flex items-center justify-center flex-shrink-0 neon-glow`}
                      whileHover={{
                        rotate: 360,
                      }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <div>
                      <h4 className="text-lg font-semibold text-light mb-1">
                        {method.title}
                      </h4>
                      <p className="text-light/70">{method.value}</p>
                    </div>
                  </div>
                </motion.a>
              );
            })}

            {/* Quick info */}
            <motion.div
              variants={itemVariants}
              className="p-6 rounded-xl border border-accent/30 bg-accent/5 backdrop-blur-sm mt-8"
            >
              <h4 className="text-lg font-semibold text-light mb-3">معلومات سريعة</h4>
              <ul className="space-y-2 text-light/70 text-sm">
                <li>✓ الرد السريع على الاستفسارات</li>
                <li>✓ دعم فني متاح 24/7</li>
                <li>✓ حل سريع للمشاكل</li>
              </ul>
            </motion.div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.8 }}
            className="p-8 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md"
          >
            <h3 className="text-2xl font-semibold mb-6 text-light">أرسل لنا رسالة</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name field */}
              <motion.div
                whileFocus={{ scale: 1.02 }}
                className="relative"
              >
                <label className="block text-sm font-medium text-light/80 mb-2">
                  الاسم
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-light placeholder-light/40 focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20 transition-smooth"
                  placeholder="اسمك"
                />
              </motion.div>

              {/* Email field */}
              <motion.div
                whileFocus={{ scale: 1.02 }}
                className="relative"
              >
                <label className="block text-sm font-medium text-light/80 mb-2">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-light placeholder-light/40 focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20 transition-smooth"
                  placeholder="بريدك الإلكتروني"
                />
              </motion.div>

              {/* Message field */}
              <motion.div
                whileFocus={{ scale: 1.02 }}
                className="relative"
              >
                <label className="block text-sm font-medium text-light/80 mb-2">
                  الرسالة
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-light placeholder-light/40 focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20 transition-smooth resize-none"
                  placeholder="رسالتك..."
                />
              </motion.div>

              {/* Submit button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-lg font-semibold text-white flex items-center justify-center gap-2 transition-smooth neon-glow"
              >
                <Send size={18} />
                <span>إرسال الرسالة</span>
              </motion.button>

              {/* Success message */}
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-4 rounded-lg bg-accent/20 border border-accent/50 text-accent text-center"
                >
                  ✓ تم إرسال رسالتك بنجاح! شكراً لتواصلك معنا
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
