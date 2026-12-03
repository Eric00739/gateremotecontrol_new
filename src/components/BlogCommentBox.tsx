'use client';

import { FormEvent, useRef, useState } from 'react';
import { Check, Copy, MessageSquare, Send } from 'lucide-react';
import { siteContact } from '@/data/site';
import type { Locale } from '@/i18n';
import type { Dictionary } from '@/i18n/dictionaries';
import { trackEvent } from '@/lib/analytics';

type CommentBoxCopy = Dictionary['blogPost']['commentBox'];

const defaultCopy: CommentBoxCopy = {
  eyebrow: 'RF questions by email or WhatsApp',
  title: 'Ask Eric About Your Remote or Receiver',
  subtitle: 'Describe your remote or receiver, the issue and what you have already tried. Add model details and your country if available.',
  draftNote: 'Opens a draft in your email app or WhatsApp. Review it, attach any photos and send your message.',
  nameLabel: 'Name',
  namePlaceholder: 'Your name',
  emailLabel: 'Email',
  emailPlaceholder: 'you@company.com',
  companyLabel: 'Company',
  optionalTag: '(optional)',
  companyPlaceholder: 'Company name',
  questionLabel: 'RF question',
  questionPlaceholder: 'Describe your system, the problem and what you have already tried.',
  openEmailCta: 'Open Email Draft',
  openWhatsAppCta: 'Continue in WhatsApp',
  copyDraftCta: 'Copy Draft',
  copiedCta: 'Copied',
  emailStatus: 'Email draft requested. Review and send it in your email app. If no app opened, email {email} directly or use WhatsApp.',
  whatsAppStatus: 'WhatsApp draft opened. Review it, attach remote photos and send your question.',
  questionRequiredHint: 'Enter your RF question before opening WhatsApp or copying.',
};

export default function BlogCommentBox({
  articleTitle,
  locale = 'en',
  copy = defaultCopy,
}: {
  articleTitle: string;
  locale?: Locale;
  copy?: CommentBoxCopy;
}) {
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const readFormValues = () => {
    const formElement = formRef.current;
    if (!formElement) return { name: '', email: '', company: '', message: '' };
    const form = new FormData(formElement);
    return {
      name: String(form.get('name') || '').trim(),
      email: String(form.get('email') || '').trim(),
      company: String(form.get('company') || '').trim(),
      message: String(form.get('message') || '').trim(),
    };
  };

  const buildBody = ({ name, email, company, message }: ReturnType<typeof readFormValues>) =>
    [
      `Article: ${articleTitle}`,
      typeof window !== 'undefined' ? `Page: ${window.location.href}` : '',
      '',
      name ? `Name: ${name}` : '',
      email ? `Email: ${email}` : '',
      company ? `Company: ${company}` : '',
      '',
      'RF question:',
      message,
    ]
      .filter((line, index, list) => line !== '' || (index > 0 && list[index - 1] !== ''))
      .join('\n')
      .trim();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = readFormValues();
    const body = buildBody(values);

    const mailto = new URL(`mailto:${siteContact.email}`);
    mailto.searchParams.set('subject', `RF question: ${articleTitle}`);
    mailto.searchParams.set('body', body);
    trackEvent('inquiry_email_click', {
      placement: 'blog_comment_box',
      request_type: 'blog_question',
      locale,
      source_page: window.location.pathname,
    });
    window.location.href = mailto.toString();
    setStatus(copy.emailStatus.replaceAll('{email}', siteContact.email));
  };

  const handleWhatsApp = () => {
    const values = readFormValues();
    if (!values.message) {
      setStatus(copy.questionRequiredHint);
      formRef.current?.querySelector<HTMLTextAreaElement>('textarea[name="message"]')?.focus();
      return;
    }

    const text = buildBody(values);
    trackEvent('inquiry_whatsapp_click', {
      placement: 'blog_comment_box',
      request_type: 'blog_question',
      locale,
      source_page: window.location.pathname,
    });
    window.open(
      `https://wa.me/${siteContact.whatsAppNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
    setStatus(copy.whatsAppStatus);
  };

  const handleCopy = async () => {
    const values = readFormValues();
    if (!values.message) {
      setStatus(copy.questionRequiredHint);
      formRef.current?.querySelector<HTMLTextAreaElement>('textarea[name="message"]')?.focus();
      return;
    }

    const text = buildBody(values);
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      } finally {
        document.body.removeChild(textarea);
      }
    }

    if (ok) {
      setCopied(true);
      trackEvent('inquiry_copy_click', {
        placement: 'blog_comment_box',
        request_type: 'blog_question',
        locale,
        source_page: window.location.pathname,
      });
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="rf-question"
      data-testid="blog-rf-question"
      className="mt-10 w-full scroll-mt-24 rounded-lg border border-[#D7E2EE] bg-[#F8FAFC] p-5 shadow-sm shadow-[#0F172A]/5 sm:p-6"
      aria-labelledby="rf-question-title"
    >
      <div id="comments" className="flex scroll-mt-24 flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A3F00]"
            style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h2
            id="rf-question-title"
            className="mt-2 break-words text-xl font-bold leading-tight text-[#0F172A] sm:text-2xl"
            style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
          >
            {copy.title}
          </h2>
          <p className="mt-2 text-sm leading-7 text-[#475569]">
            {copy.subtitle}
          </p>
        </div>
        <p className="w-full rounded-md border border-[#FFE0B8] bg-[#FFF7ED] px-3 py-2 text-xs leading-5 text-[#9A3412] sm:max-w-[230px]">
          {copy.draftNote}
        </p>
      </div>

      <form ref={formRef} className="mt-5 space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid min-w-0 gap-2 text-xs font-bold text-[#334155]">
            {copy.nameLabel}
            <input
              name="name"
              type="text"
              required
              placeholder={copy.namePlaceholder}
              className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#FF8A1F] focus:outline-none"
            />
          </label>
          <label className="grid min-w-0 gap-2 text-xs font-bold text-[#334155]">
            {copy.emailLabel}
            <input
              name="email"
              type="email"
              required
              placeholder={copy.emailPlaceholder}
              className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#FF8A1F] focus:outline-none"
            />
          </label>
        </div>
        <label className="grid min-w-0 gap-2 text-xs font-bold text-[#334155]">
          <span>
            {copy.companyLabel} <span className="font-medium text-[#64748B]">{copy.optionalTag}</span>
          </span>
          <input
            name="company"
            type="text"
            placeholder={copy.companyPlaceholder}
            className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#FF8A1F] focus:outline-none"
          />
        </label>
        <label className="grid min-w-0 gap-2 text-xs font-bold text-[#334155]">
          {copy.questionLabel}
          <textarea
            name="message"
            required
            rows={4}
            placeholder={copy.questionPlaceholder}
            className="w-full resize-y rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm leading-6 text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#FF8A1F] focus:outline-none"
          />
        </label>
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleWhatsApp}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#15803D] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#166534]"
            >
              {copy.openWhatsAppCta}
            </button>
            <button
              type="submit"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#FF8A1F] px-5 py-2.5 text-sm font-bold text-[#062748] transition-colors hover:bg-[#F97316]"
            >
              {copy.openEmailCta} <Send className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-semibold text-[#475569] transition-colors hover:border-[#FF8A1F]/60 hover:text-[#0F172A]"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
              {copied ? copy.copiedCta : copy.copyDraftCta}
            </button>
          </div>
          {status && <p role="status" className="text-xs leading-5 text-[#475569]">{status}</p>}
        </div>
      </form>
    </section>
  );
}
