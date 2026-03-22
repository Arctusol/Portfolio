import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Mail, MapPin } from 'lucide-react';
import SocialLinks from '../common/SocialLinks';
import ContactForm from './contact/ContactForm';
import SectionLayout from '../common/SectionLayout';

const ContactSection = () => {
  const { t } = useTranslation();

  return (
    <SectionLayout
      id="contact"
      title={t('contact.title')}
      className="max-w-[1920px]"
    >
      <div className="max-w-4xl mx-auto px-4 lg:px-8 xl:px-12">
        {/* Accroche */}
        <motion.p
          className="text-center text-xl md:text-2xl text-muted mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {t('contact.accroche')}
        </motion.p>

        {/* Quick links */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* Email */}
          <a
            href="mailto:antonin.bourdelle@wearegenial.com"
            className="flex flex-col items-center gap-3 p-6 rounded-lg bg-input-bg border border-input-border hover:border-neon transition-all"
          >
            <Mail className="h-6 w-6 text-neon" />
            <span className="text-sm text-foreground">antonin.bourdelle@wearegenial.com</span>
          </a>

          {/* Social */}
          <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-input-bg border border-input-border">
            <SocialLinks variant="header" showPreviews={true} />
            <span className="text-sm text-muted">{t('contact.social_label')}</span>
          </div>

          {/* Location */}
          <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-input-bg border border-input-border">
            <MapPin className="h-6 w-6 text-neon" />
            <span className="text-sm text-foreground">📍 Bordeaux, France</span>
          </div>
        </motion.div>

        {/* Contact form */}
        <ContactForm />
      </div>
    </SectionLayout>
  );
};

export default ContactSection;
