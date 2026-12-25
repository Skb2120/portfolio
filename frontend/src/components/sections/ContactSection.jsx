import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import gsap from 'gsap';
import { Mail, Phone, Briefcase, MessageSquare, Send, Loader2, MapPin, Clock, Github, Linkedin } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { GlassCard, GlassButton, GlassInput, GlassSelect, GlassTextarea, GlassBadge } from '../ui/GlassCard';
import { publicApi } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import SectionBackdrop from '../ui/SectionBackdrop';

export function ContactSection() {
  const contactRef = useRef(null);
  const isInView = useInView(contactRef, { once: true, margin: '-100px' });
  const { success: showSuccess, error: showError, warning: showWarning } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    project_idea: '',
    message: ''
  });
  const [errors, setErrors] = useState({});

  React.useEffect(() => {
    if (isInView) {
      const ctx = gsap.context(() => {
        gsap.fromTo('.contact-form', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' });
        gsap.fromTo('.contact-info-item', { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.2 });
      }, contactRef.current);
      return () => ctx.revert();
    }
  }, [isInView, contactRef]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setSubmitting(true);
    try {
      await publicApi.submitMessage(formData);
      setFormData({ name: '', email: '', phone: '', service: '', project_idea: '', message: '' });

      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
      const notificationTemplateId = import.meta.env.VITE_EMAILJS_NOTIFICATION_TEMPLATE_ID;
      const autoReplyTemplateId = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID;

      if (!serviceId || !publicKey || !notificationTemplateId || !autoReplyTemplateId) {
        showWarning('Message saved, but EmailJS is not configured yet. The submission is available in Admin → Messages.');
        return;
      }

      const commonParams = {
        from_name: formData.name.trim(),
        reply_to: formData.email.trim(),
        phone: formData.phone.trim() || 'Not provided',
        service: formData.service || 'Not specified',
        project_idea: formData.project_idea.trim() || 'Not provided',
        message: formData.message.trim(),
        submitted_at: new Date().toLocaleString()
      };
      const emailResults = await Promise.allSettled([
        emailjs.send(serviceId, notificationTemplateId, commonParams, { publicKey }),
        emailjs.send(serviceId, autoReplyTemplateId, {
          ...commonParams,
          email: formData.email.trim(),
          user_email: formData.email.trim(),
          recipient_email: formData.email.trim(),
          to_email: formData.email.trim(),
          name: formData.name.trim(),
          to_name: formData.name.trim()
        }, { publicKey })
      ]);
      const adminEmailSent = emailResults[0].status === 'fulfilled';
      const acknowledgmentEmailSent = emailResults[1].status === 'fulfilled';

      if (adminEmailSent && acknowledgmentEmailSent) {
        showSuccess('Message sent Successfully. accepted the notification and confirmation emails.');
      } else {
        const failedEmails = emailResults
          .map((result, index) => {
            if (result.status !== 'rejected') return null;
            const emailType = index === 0 ? 'notification email' : 'confirmation email';
            const reason = typeof result.reason?.text === 'string'
              ? result.reason.text
              : typeof result.reason?.message === 'string'
                ? result.reason.message
                : 'EmailJS request failed';
            return `${emailType}: ${reason.slice(0, 160)}`;
          })
          .filter(Boolean);
        showWarning(`Message saved, but ${failedEmails.join('; ')}.`);
      }
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const serviceOptions = [
    { value: '', label: 'Select a service' },
    { value: 'Custom Firmware Development', label: 'Custom Firmware Development' },
    { value: 'IoT System Architecture', label: 'IoT System Architecture' },
    { value: 'PCB Design & Hardware Prototyping', label: 'PCB Design & Hardware Prototyping' },
    { value: 'BLE & Wireless Connectivity', label: 'BLE & Wireless Connectivity' },
    { value: 'IoT Dashboard & Visualization', label: 'IoT Dashboard & Visualization' },
    { value: 'Embedded Security Audit', label: 'Embedded Security Audit' },
    { value: 'Other', label: 'Other / Custom Project' }
  ];

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'contact@skb.dev',
      href: 'mailto:sarathkumarbme27@gmail.com',
      color: 'cyan'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Remote',
      color: 'emerald'
    },
    {
      icon: Clock,
      title: 'Availability',
      value: 'Mon-Sat : 4PM-10PM UTC, Sun : 7AM - 10PM UTC', 
      color: 'amber'
    },
    {
      icon: Github,
      title: 'GitHub',
      value: 'github.com/skb',
      href: 'https://github.com',
      color: 'magenta'
    }
  ];

  return (
    <section id="contact" data-reveal="fade" className="portfolio-section section-contact py-24 lg:py-32 relative" ref={contactRef}>
      <SectionBackdrop src="/backgrounds/contact-network.svg" className="backdrop-contact" />
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-neon-cyan/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-neon-magenta/3 rounded-full blur-3xl" />
      </div>

      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <motion.span className="badge badge-cyan inline-block mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <MessageSquare className="w-3 h-3 mr-1" aria-hidden="true" />
            Contact
          </motion.span>
          <motion.h2 className="section-title text-gradient-primary font-display" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            Let's Work Together
          </motion.h2>
          <motion.p className="section-subtitle mx-auto max-w-3xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            Have a project in mind? Get in touch and let's build something amazing together.
            Free initial consultation — no strings attached.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Contact Info Sidebar */}
          <motion.div className="lg:col-span-1" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
            <GlassCard className="p-6 h-full glass-strong relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-neon-emerald/5" />
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-text-primary mb-6 font-display">Get In Touch</h3>

                <div className="space-y-5 mb-8">
                  {contactInfo.map((item, i) => (
                    <motion.a
                      key={item.title}
                      href={item.href || '#'}
                      target={item.href ? '_blank' : undefined}
                      rel={item.href ? 'noopener noreferrer' : undefined}
                      className="contact-info-item flex items-start gap-4 group"
                      whileHover={{ x: 4 }}
                    >
                      <div className={`w-12 h-12 rounded-xl glass flex items-center justify-center badge-${item.color} group-hover:border-neon-cyan/50 transition-all flex-shrink-0`}>
                        <item.icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-text-muted text-sm font-medium uppercase tracking-wider">{item.title}</p>
                        <p className="text-text-primary font-medium mt-0.5">{item.value}</p>
                      </div>
                    </motion.a>
                  ))}
                </div>

                {/* Social Links */}
                <div className="pt-6 border-t border-border-subtle">
                  <p className="text-text-muted text-sm font-medium uppercase tracking-wider mb-4">Follow My Work</p>
                  <div className="flex gap-3">
                    <motion.a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl glass flex items-center justify-center text-text-muted hover:text-neon-cyan hover:border-neon-cyan/50 transition-all group"
                      aria-label="GitHub"
                      onMouseEnter={(event) => { event.currentTarget.style.transform = 'translateY(-2px) scale(1.1)'; }}
                      onMouseLeave={(event) => { event.currentTarget.style.transform = ''; }}
                    >
                      <Github className="w-5 h-5" aria-hidden="true" />
                    </motion.a>
                    <motion.a
                      href="https://www.linkedin.com/in/sarathkumar-b-/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl glass flex items-center justify-center text-text-muted hover:text-neon-emerald hover:border-neon-emerald/50 transition-all group"
                      aria-label="LinkedIn"
                      whileHover={{ scale: 1.1, y: -2 }}
                    >
                      <Linkedin className="w-5 h-5" aria-hidden="true" />
                    </motion.a>
                    <motion.a
                      href="mailto:sarathkumarbme27@gmail.com"
                      className="w-10 h-10 rounded-xl glass flex items-center justify-center text-text-muted hover:text-neon-magenta hover:border-neon-magenta/50 transition-all group"
                      aria-label="Email"
                      whileHover={{ scale: 1.1, y: -2 }}
                    >
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Contact Form */}
          <motion.div className="lg:col-span-2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
            <GlassCard className="contact-form p-6 lg:p-8 glass-strong relative overflow-hidden" hover>
              <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-neon-emerald/5" />
              <div className="relative z-10">
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid md:grid-cols-2 gap-6">
                    <GlassInput
                      label="Your Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      error={errors.name}
                      placeholder="John Doe"
                      icon={Mail}
                      required
                      autoComplete="name"
                    />
                    <GlassInput
                      label="Email Address"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      error={errors.email}
                      placeholder="john@example.com"
                      icon={Mail}
                      required
                      autoComplete="email"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <GlassInput
                      label="Phone Number (Optional)"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      icon={Phone}
                      autoComplete="tel"
                    />
                    <GlassSelect
                      label="Service / Domain"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      options={serviceOptions}
                    />
                  </div>

                  <GlassTextarea
                    label="Project Idea / Requirements"
                    name="project_idea"
                    value={formData.project_idea}
                    onChange={handleChange}
                    placeholder="Describe your project idea, requirements, timeline, and budget..."
                    rows={4}
                    icon={MessageSquare}
                  />

                  <GlassTextarea
                    label="Additional Message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    error={errors.message}
                    placeholder="Any additional details..."
                    rows={3}
                    icon={MessageSquare}
                    required
                  />

                  <GlassButton
                    type="submit"
                    variant="primary"
                    className="w-full"
                    size="lg"
                    loading={submitting}
                    whileHover={{ scale: 1.01, y: -2 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 w-5 h-5" aria-hidden="true" />
                      </>
                    )}
                  </GlassButton>

                  <p className="text-center text-text-muted text-sm">
                    By submitting, you agree to our{' '}
                    <a href="#" className="text-neon-cyan hover:underline">Privacy Policy</a>
                    {' '}and{' '}
                    <a href="#" className="text-neon-cyan hover:underline">Terms of Service</a>
                  </p>
                </form>
              </div>
            </GlassCard>

            {/* Response Time Info */}
            <motion.div className="mt-6 grid grid-cols-3 gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
              {[
                { icon: Clock, value: '< 24h', label: 'Response Time' },
                { icon: Briefcase, value: 'Free', label: 'Initial Consultation' },
                { icon: Send, value: '100%', label: 'Projects Delivered' }
              ].map((item, i) => (
                <GlassCard key={item.label} className="p-4 text-center hover-enabled" hover>
                  <item.icon className="w-6 h-6 text-neon-cyan mx-auto mb-2" aria-hidden="true" />
                  <div className="text-2xl font-bold text-text-primary font-display">{item.value}</div>
                  <div className="text-text-muted text-xs">{item.label}</div>
                </GlassCard>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
