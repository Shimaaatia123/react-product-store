import { useState, useEffect, useRef } from "react";

const EMAIL = "shaimaa.attia.dev26@gmail.com";
const GITHUB = "https://github.com/Shimaaatia123";
const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = process.env.REACT_APP_WEB3FORMS_KEY;
const MIN = 10;
const MAX = 1000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TOPICS = ["Job opportunity", "Project question", "Feedback", "Something else"];
const INITIAL = { name: "", email: "", topic: TOPICS[0], message: "" };

const FAQ = [
  {
    q: "Is this a real store?",
    a: "No. It is a demo store built to show my React skills. Products come from a local copy of the DummyJSON data, and there is no real checkout or payment.",
  },
  {
    q: "Did you design the template yourself?",
    a: "No. It started from a ready TemplateMo template that I checked, fixed and customized, then I rebuilt the pages in React with my own design layer.",
  },
  {
    q: "Does this contact form really send my message?",
    a: "Yes. It sends through a free form service to my inbox. If the service is unavailable, the page tells you and gives you an email link instead.",
  },
  {
    q: "Where can I see the code?",
    a: "The whole project is public on my GitHub, and the link is on this page and in the footer.",
  },
];

const Ico = ({ children }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const MailIcon = () => (<Ico><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3 8l9 6 9-6" /></Ico>);
const GitIcon = () => (<Ico><path d="M9 19c-4 1.5-4-2-6-2m12 4v-3.5a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.3 1.3a11.400 11.400 0 0 0-6 0C6.700 2.800 5.700 3.100 5.700 3.100a4.300 4.300 0 0 0-.1 3.200A4.600 4.600 0 0 0 4.300 9.500c0 4.600 2.800 5.700 5.500 6A3 3 0 0 0 9 17.800V21" /></Ico>);
const BriefIcon = () => (<Ico><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></Ico>);
const SendIcon = () => (<Ico><path d="M22 2L11 13" /><path d="M22 2l-7 20-4-9-9-4 20-7z" /></Ico>);
const CheckIcon = () => (<Ico><path d="M5 12.500l4.500 4.500L19 7.500" /></Ico>);

export default function ContactPage() {
  const [values, setValues] = useState(INITIAL);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(0);
  const honeyRef = useRef(null);

  useEffect(() => {
    document.title = "Contact | Product Store";
    return () => {
      document.title = "React Product Store";
    };
  }, []);

  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (values.message.trim().length < MIN) errors.message = `Please write at least ${MIN} characters.`;

  const show = (k) => touched[k] && errors[k];
  const change = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const blur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent("[Product Store] " + values.topic)}&body=${encodeURIComponent(values.message + "\n\n" + values.name)}`;

   async function handleSubmit(e) {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    const first = ["name", "email", "message"].find((k) => errors[k]);
    if (first) {
      const el = document.getElementById("ps-ct-" + first);
      if (el) el.focus();
      return;
    }
    if (honeyRef.current && honeyRef.current.value) {
      setStatus("success"); // a bot filled the hidden field: pretend, send nothing
      return;
    }
    setStatus("sending");
    try {
      if (!ACCESS_KEY) throw new Error("Missing access key");
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: values.name.trim(),
          email: values.email.trim(),
          topic: values.topic,
          message: values.message.trim(),
          subject: `New message from ${values.name.trim()} | Product Store`,
          from_name: "Product Store",
        }),
      });
      const data = await res.json();
      if (res.ok && (data.success === true || data.success === "true")) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  }

  function reset() {
    setValues(INITIAL);
    setTouched({});
    setStatus("idle");
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (err) {
      setCopied(false);
    }
  }

  const fieldProps = (k) => ({
    id: "ps-ct-" + k,
    name: k,
    value: values[k],
    onChange: change,
    onBlur: blur,
    "aria-invalid": show(k) ? "true" : "false",
    "aria-describedby": show(k) ? "ps-ct-" + k + "-err" : undefined,
  });

  return (
    <>
      <section className="ps-ct-hero">
        <div className="container">
          <span className="ps-ct-kicker"><i /> Contact</span>
          <h1>Let’s <span className="ps-grad">talk</span></h1>
          <p>Have a question about this project, or an opportunity to share? Send a message and I will read it.</p>
        </div>
      </section>

      <section className="ps-ct-main">
        <div className="container">
          <div className="ps-ct-grid">
            <aside className="ps-ct-side">
              <div className="ps-ct-card">
                <span className="ps-ct-ico"><MailIcon /></span>
                <div>
                  <h3>Email</h3>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  <button type="button" className="ps-ct-copy" onClick={copyEmail}>
                    {copied ? "Copied ✓" : "Copy email"}
                  </button>
                </div>
              </div>
              <div className="ps-ct-card">
                <span className="ps-ct-ico"><GitIcon /></span>
                <div>
                  <h3>GitHub</h3>
                  <a href={GITHUB} target="_blank" rel="noreferrer">github.com/Shimaaatia123</a>
                  <p>The full source code of this store is public.</p>
                </div>
              </div>
              <div className="ps-ct-card">
                <span className="ps-ct-ico"><BriefIcon /></span>
                <div>
                  <h3>Open to work</h3>
                  <p>Junior Laravel, PHP Backend and Full-Stack roles.</p>
                </div>
              </div>
            </aside>

            <div className="ps-ct-form-card">
              {status === "success" ? (
                <div className="ps-ct-success" role="status">
                  <span className="ps-ct-tick"><CheckIcon /></span>
                  <h2>Message sent</h2>
                  <p>Thank you, {values.name.trim() || "friend"}. I will reply to {values.email.trim() || "your email"}.</p>
                  <button type="button" className="ps-btn ps-btn-outline" onClick={reset}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h2>Send a message</h2>

                  <div className="ps-ct-row">
                    <div className={`ps-ct-field${show("name") ? " has-error" : ""}`}>
                      <label htmlFor="ps-ct-name">Your name</label>
                      <input type="text" autoComplete="name" placeholder="Your name" {...fieldProps("name")} />
                      {show("name") && <span className="ps-ct-err" id="ps-ct-name-err">{errors.name}</span>}
                    </div>
                    <div className={`ps-ct-field${show("email") ? " has-error" : ""}`}>
                      <label htmlFor="ps-ct-email">Email</label>
                      <input type="email" autoComplete="email" placeholder="you@example.com" {...fieldProps("email")} />
                      {show("email") && <span className="ps-ct-err" id="ps-ct-email-err">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="ps-ct-field">
                    <span className="ps-ct-label">What is it about?</span>
                    <div className="ps-ct-chips">
                      {TOPICS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          className={`ps-ct-chip${values.topic === t ? " is-on" : ""}`}
                          aria-pressed={values.topic === t}
                          onClick={() => setValues((v) => ({ ...v, topic: t }))}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className={`ps-ct-field${show("message") ? " has-error" : ""}`}>
                    <label htmlFor="ps-ct-message">Message</label>
                    <textarea rows="6" maxLength={MAX} placeholder="Write your message here..." {...fieldProps("message")} />
                    <div className="ps-ct-meta">
                      {show("message") ? <span className="ps-ct-err" id="ps-ct-message-err">{errors.message}</span> : <span />}
                      <span className="ps-ct-count">{values.message.length}/{MAX}</span>
                    </div>
                  </div>

                  <input type="text" name="_honey" ref={honeyRef} tabIndex={-1} autoComplete="off" className="ps-ct-hp" aria-hidden="true" />

                  {status === "error" && (
                    <p className="ps-ct-fail" role="alert">
                      Sorry, the message could not be sent. You can{" "}
                      <a href={mailto}>send it with your email app</a> instead.
                    </p>
                  )}

                  <button type="submit" className="ps-btn ps-btn-primary ps-ct-submit" disabled={status === "sending"}>
                    {status === "sending" ? "Sending..." : (<><SendIcon /> Send message</>)}
                  </button>
                </form>
              )}
            </div>
          </div>

                    <div className="ps-ct-notes">
            <div className="ps-ct-notes-inner">
              <div className="ps-ct-notes-head">
                <span className="ps-ct-notes-kicker"><i /> About this project</span>
                <h2>Good to <span className="ps-grad">know</span></h2>
                <p className="ps-ct-notes-sub">Honest answers about how this project was built.</p>
              </div>
              {FAQ.map((f, i) => (
                <div key={f.q} className={`ps-ct-note${open === i ? " is-open" : ""}`}>
                  <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                    <em>{String(i + 1).padStart(2, "0")}</em>
                    <span>{f.q}</span>
                    <b aria-hidden="true">+</b>
                  </button>
                  <div className="ps-ct-note-ans"><div><p>{f.a}</p></div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}