import { useId, useState, type ChangeEvent, type FormEvent } from 'react';
import { profile } from '../data/profile';
import { isReal, isUrl, prettyUrl } from '../lib/content';
import { Alert, ArrowUpRight, Check, Github, Linkedin, Mail, MapPin, Send, Spinner } from './Icons';
import { SectionHeader } from './SectionHeader';
import { Txt } from './Txt';

/**
 * Contact form backed by Web3Forms (https://web3forms.com) — a free service that
 * forwards submissions to your inbox with no backend. Set VITE_WEB3FORMS_KEY in .env.
 * Without a key the form says so plainly and offers a mailto fallback.
 */
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
const ENDPOINT = 'https://api.web3forms.com/submit';

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = 'idle' | 'sending' | 'success' | 'error';

const EMPTY: Fields = { name: '', email: '', subject: '', message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Please enter a valid email address.';
  if (f.subject.trim().length < 3) e.subject = 'Please add a short subject.';
  if (f.message.trim().length < 20) e.message = 'Please write at least 20 characters.';
  else if (f.message.length > 5000) e.message = 'Please keep your message under 5,000 characters.';
  return e;
}

export function Contact() {
  const uid = useId();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [feedback, setFeedback] = useState('');

  const configured = !!ACCESS_KEY;
  const hasEmail = isReal(profile.email);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...fields, [e.target.name]: e.target.value };
    setFields(next);
    if (touched) setErrors(validate(next));
    if (status !== 'idle' && status !== 'sending') setStatus('idle');
  };

  const mailtoHref = () =>
    `mailto:${profile.email}?subject=${encodeURIComponent(fields.subject)}&body=${encodeURIComponent(
      `${fields.message}\n\n— ${fields.name} (${fields.email})`,
    )}`;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched(true);
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    // Honeypot: bots fill hidden fields; silently accept.
    const form = e.currentTarget;
    if ((form.elements.namedItem('botcheck') as HTMLInputElement)?.checked) return;

    if (!configured) {
      if (hasEmail) {
        window.location.href = mailtoHref();
        setStatus('success');
        setFeedback('Your email app should open with the message pre-filled. Just press send.');
      } else {
        setStatus('error');
        setFeedback('The contact form is not connected yet. See the setup note below the form.');
      }
      return;
    }

    setStatus('sending');
    setFeedback('');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          ...fields,
          subject: `Portfolio: ${fields.subject}`,
          from_name: 'Portfolio Contact Form',
          replyto: fields.email,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) throw new Error(data.message || `Request failed (${res.status})`);
      setStatus('success');
      setFeedback("Thank you, your message has been sent. I'll get back to you soon.");
      setFields(EMPTY);
      setTouched(false);
      setErrors({});
    } catch (err) {
      setStatus('error');
      setFeedback(
        `Sorry, your message could not be sent${err instanceof Error && err.message ? ` (${err.message})` : ''}. ` +
          (hasEmail ? `Please try again or email me directly at ${profile.email}.` : 'Please try again shortly.'),
      );
    }
  };

  const field = (name: keyof Fields, label: string, props: Record<string, unknown> = {}, textarea = false) => {
    const id = `${uid}-${name}`;
    const err = errors[name];
    const common = {
      id,
      name,
      value: fields[name],
      onChange,
      'aria-invalid': !!err,
      'aria-describedby': err ? `${id}-err` : undefined,
      required: true,
      ...props,
    };
    return (
      <div className={`field${err ? ' field--error' : ''}`}>
        <label htmlFor={id}>{label}</label>
        {textarea ? <textarea rows={6} {...common} /> : <input {...common} />}
        {err && (
          <p id={`${id}-err`} className="field-error">
            {err}
          </p>
        )}
      </div>
    );
  };

  const channels = [
    hasEmail && { href: `mailto:${profile.email}`, label: 'Email', value: profile.email, Icon: Mail },
    isUrl(profile.linkedin) && { href: profile.linkedin, label: 'LinkedIn', value: prettyUrl(profile.linkedin), Icon: Linkedin },
    isUrl(profile.github) && { href: profile.github, label: 'GitHub', value: prettyUrl(profile.github), Icon: Github },
  ].filter(Boolean) as { href: string; label: string; value: string; Icon: typeof Mail }[];

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeader
          id="contact-title"
          index="05"
          eyebrow="Contact"
          title="Let's build"
          accent="something together."
          lead="Have a role, project or idea in mind? I'd be glad to hear about it."
        />

        <div className="contact-grid">
          <aside className="contact-info glass fx-card no-tilt reveal">
            {hasEmail ? (
              <a className="contact-email" href={`mailto:${profile.email}`}>
                {profile.email}
                <ArrowUpRight size={22} />
              </a>
            ) : (
              <Txt as="p" value={profile.email} className="contact-email" />
            )}

            <ul className="channels">
              {channels.map(({ href, label, value, Icon }) => (
                <li key={label}>
                  <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    <span className="channel-icon">
                      <Icon size={18} />
                    </span>
                    <span>
                      <span className="channel-label mono">{label}</span>
                      <span className="channel-value">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
              {isReal(profile.location) && (
                <li>
                  <span className="channel-static">
                    <span className="channel-icon">
                      <MapPin size={18} />
                    </span>
                    <span>
                      <span className="channel-label mono">Location</span>
                      <span className="channel-value">{profile.location}</span>
                    </span>
                  </span>
                </li>
              )}
            </ul>
          </aside>

          <form className="contact-form glass fx-card no-tilt reveal" onSubmit={onSubmit} noValidate aria-describedby={!configured ? `${uid}-setup` : undefined}>
            <div className="field-row">
              {field('name', 'Name', { autoComplete: 'name', maxLength: 100 })}
              {field('email', 'Email', { type: 'email', autoComplete: 'email', inputMode: 'email', maxLength: 150 })}
            </div>
            {field('subject', 'Subject', { maxLength: 150 })}
            {field('message', 'Message', { maxLength: 5000 }, true)}

            <input type="checkbox" name="botcheck" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <button type="submit" className="btn btn-primary btn-block btn-shine" disabled={status === 'sending'} aria-busy={status === 'sending'}>
              {status === 'sending' ? <Spinner /> : <Send size={16} />}
              <span>{status === 'sending' ? 'Sending…' : configured ? 'Send Message' : hasEmail ? 'Send via Email App' : 'Send Message'}</span>
            </button>

            <div aria-live="polite" role="status">
              {(status === 'success' || status === 'error') && (
                <p className={`form-status form-status--${status}`}>
                  {status === 'success' ? <Check size={18} /> : <Alert size={18} />}
                  <span>{feedback}</span>
                </p>
              )}
            </div>

            {!configured && (
              <p id={`${uid}-setup`} className="form-setup">
                <Alert size={16} />
                <span>
                  This form is not connected to an email service yet, so it cannot send messages directly.{' '}
                  {hasEmail ? 'Submitting opens your email app instead. ' : ''}
                  To enable direct sending, add a free Web3Forms key as <code>VITE_WEB3FORMS_KEY</code> (see README).
                </span>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
