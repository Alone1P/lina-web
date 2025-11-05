import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark border-t border-white/10 py-12 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <motion.div
          className="absolute top-0 left-1/4 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-10"
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-right"
          >
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
              LINA Bot
            </h3>
            <p className="text-light/60 text-sm">
              الذكاء الممتع في كل مجموعة
            </p>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center"
          >
            <h4 className="font-semibold text-light mb-4">الروابط السريعة</h4>
            <ul className="space-y-2 text-light/60 text-sm">
              <li>
                <a href="#" className="hover:text-accent transition-smooth">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-smooth">
                  المميزات
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-smooth">
                  الدعم
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center md:text-left"
          >
            <h4 className="font-semibold text-light mb-4">تابعنا</h4>
            <div className="flex gap-4 justify-center md:justify-start">
              {['Twitter', 'Discord', 'Telegram'].map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.3 }}
                  className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-light/60 hover:text-accent hover:border-accent/50 transition-smooth"
                >
                  {social[0]}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8 }}
          className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8 origin-left"
        />

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <p className="text-light/60 text-sm flex items-center justify-center gap-2">
            © {currentYear} LINA Bot. Developed by Shado
            <motion.span
              className="heartbeat"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              <Heart size={16} className="text-secondary" fill="currentColor" />
            </motion.span>
          </p>
          <div className="mt-4 flex items-center justify-center gap-4">
            <a
              href="https://wa.me/201501145599"
              target="_blank"
              rel="noopener noreferrer"
              className="text-light/60 hover:text-accent text-sm transition-smooth"
            >
              📞 تواصل معنا
            </a>
            <span className="text-light/30">•</span>
            <a
              href="#"
              className="text-light/60 hover:text-accent text-sm transition-smooth"
            >
              سياسة الخصوصية
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
