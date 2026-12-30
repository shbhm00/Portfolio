/**
 * Contact Page — Stark Single-Rail Direct Connect & Form
 */

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, Input, Textarea, CheckIcon, EmailIcon } from '@/components/ui';
import { useForm, useSEO } from '@/hooks';
import { SITE_CONFIG, VALIDATION_MESSAGES } from '@/constants';
import { isValidEmail, isEmpty } from '@/utils';
import type { ContactFormData } from '@/types';

function validateContactForm(
  values: ContactFormData
): Partial<Record<keyof ContactFormData, string>> {
  const errors: Partial<Record<keyof ContactFormData, string>> = {};

  if (isEmpty(values.name)) {
    errors.name = VALIDATION_MESSAGES.required('Name');
  } else if (values.name.length < 2) {
    errors.name = VALIDATION_MESSAGES.minLength('Name', 2);
  }

  if (isEmpty(values.email)) {
    errors.email = VALIDATION_MESSAGES.required('Email');
  } else if (!isValidEmail(values.email)) {
    errors.email = VALIDATION_MESSAGES.email;
  }

  if (isEmpty(values.subject)) {
    errors.subject = VALIDATION_MESSAGES.required('Subject');
  } else if (values.subject.length < 5) {
    errors.subject = VALIDATION_MESSAGES.minLength('Subject', 5);
  }

  if (isEmpty(values.message)) {
    errors.message = VALIDATION_MESSAGES.required('Message');
  } else if (values.message.length < 10) {
    errors.message = VALIDATION_MESSAGES.minLength('Message', 10);
  }

  return errors;
}

export function Contact() {
  useSEO({
    title: 'Contact',
    description:
      'Get in touch with Shubham Mishra. Reach out for freelance projects, collaboration opportunities, or just to say hello.',
    path: '/contact',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = useCallback(() => {
    void navigator.clipboard?.writeText(SITE_CONFIG.email).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  const handleSubmit = useCallback(async (values: ContactFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    // eslint-disable-next-line no-console
    console.log('Form submitted:', values);
    setIsSubmitted(true);
  }, []);

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit: onSubmit,
    reset,
  } = useForm<ContactFormData>({
    initialValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
    validate: validateContactForm,
    onSubmit: handleSubmit,
  });

  const handleSendAnother = useCallback(() => {
    reset();
    setIsSubmitted(false);
  }, [reset]);

  return (
    <section className="pt-12 pb-16 md:pt-16">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-8"
        >
          <p className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-2">Contact</p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight mb-3">
            Get in Touch
          </h1>
          <p className="text-base text-ink-muted leading-relaxed">
            Have a role, streaming project, or engineering question? Reach out directly or send a
            note below—I usually reply within 24–48 hours.
          </p>

          {/* Direct Email Copy Strip */}
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-2 font-mono text-ink underline decoration-line-strong underline-offset-4 hover:decoration-signal transition-colors"
            >
              <EmailIcon className="w-4 h-4 text-ink-muted" />
              {SITE_CONFIG.email}
            </a>
            <button
              onClick={handleCopyEmail}
              className="px-2.5 py-1 rounded-md bg-surface border border-line hover:border-line-strong text-xs font-mono text-ink-muted hover:text-ink transition-colors"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="surface-card p-8 text-center"
            >
              <div className="w-10 h-10 rounded-full bg-surface-elevated border border-line flex items-center justify-center mx-auto mb-4">
                <CheckIcon className="w-5 h-5 text-signal" />
              </div>
              <h2 className="text-lg font-semibold text-ink mb-1">Message sent</h2>
              <p className="text-sm text-ink-muted mb-6">
                Thanks for reaching out—I&apos;ll get back to you shortly.
              </p>
              <Button variant="secondary" size="sm" onClick={handleSendAnother}>
                Send another message
              </Button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={(e) => void onSubmit(e)}
              className="surface-card p-5 sm:p-6 space-y-5"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Name"
                  name="name"
                  type="text"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.name ? errors.name : undefined}
                  placeholder="Your name"
                  required
                  autoComplete="name"
                />
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.email ? errors.email : undefined}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                />
              </div>

              <Input
                label="Subject"
                name="subject"
                type="text"
                value={values.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.subject ? errors.subject : undefined}
                placeholder="What's this about?"
                required
              />

              <Textarea
                label="Message"
                name="message"
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.message ? errors.message : undefined}
                placeholder="Tell me about your project or opportunity..."
                rows={5}
                required
              />

              <div className="flex justify-end">
                <Button type="submit" variant="primary" isLoading={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
