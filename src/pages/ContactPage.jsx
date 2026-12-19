import { useState } from 'react';
import emailjs from '@emailjs/browser';
import Doodle from '../components/Doodle.jsx';


/* =========================================================
   LEFT PAGE
========================================================= */

export function ContactLeft() {
  const [opened, setOpened] = useState(false);
  const [writing, setWriting] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });


  /* ---------------------------------------------------------
     Handle input changes
  --------------------------------------------------------- */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  /* ---------------------------------------------------------
     Send email through EmailJS
  --------------------------------------------------------- */

  const handleSend = async (e) => {
    e.preventDefault();

    setSending(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setSent(true);

      setForm({
        name: '',
        email: '',
        message: '',
      });

    } catch (error) {
      console.error('EmailJS error:', error);

      alert(
        'Something went wrong while sending your message. Please try again!'
      );

    } finally {
      setSending(false);
    }
  };


  /* ---------------------------------------------------------
     Render
  --------------------------------------------------------- */

  return (
    <div className="page page--contact-left">

      {/* Decorative doodles */}

      <span className="contact-doodle contact-doodle--star">
        ✦
      </span>

      <span className="contact-doodle contact-doodle--heart">
        ♡
      </span>

      <span className="contact-doodle contact-doodle--sparkle">
        ✧
      </span>


      {/* Heading */}

      <div className="contact-heading">

        <span>
          have something in mind?
        </span>

        <h2>
          Let's make
          <br />
          something!
          <span>✉️</span>
        </h2>

      </div>


      {/* Intro */}

      <p className="contact-intro">
        Have an idea, opportunity, project
        <br />
        or just want to say hello?
      </p>


      {/* =====================================================
          ENVELOPE AREA
      ===================================================== */}

      <div
        className={`contact-envelope-area ${
          opened ? 'contact-envelope-area--opened' : ''
        } ${
          writing ? 'contact-envelope-area--writing' : ''
        }`}
      >

        {/* ===================================================
            PAPER / SLIP
        =================================================== */}

        <div
          className={`contact-paper ${
            opened ? 'contact-paper--visible' : ''
          } ${
            writing ? 'contact-paper--writing' : ''
          }`}
          onClick={() => {
            if (opened && !sent && !writing) {
              setWriting(true);
            }
          }}
        >

          {/* -----------------------------------------------
              Paper preview
          ------------------------------------------------ */}

          {!writing && !sent && (
            <div className="contact-paper__preview">

              <span className="contact-paper__tiny">
                a little note
              </span>

              <strong>
                write here ✎
              </strong>

              <span>
                click to say hello
              </span>

            </div>
          )}


          {/* -----------------------------------------------
              Writing form
          ------------------------------------------------ */}

          {writing && !sent && (
            <form
              className="contact-form"
              onSubmit={handleSend}
              onClick={(e) => e.stopPropagation()}
            >

              <div className="contact-form__title">
                Dear Tannu,
              </div>


              <label className="contact-form__field">
                <span>name</span>

                <input
                  type="text"
                  name="name"
                  placeholder="your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </label>


              <label className="contact-form__field">
                <span>email</span>

                <input
                  type="email"
                  name="email"
                  placeholder="your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </label>


              <label className="contact-form__field contact-form__field--message">
                <span>message</span>

                <textarea
                  name="message"
                  placeholder="write something..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </label>


              <button
                type="submit"
                disabled={sending}
              >
                {sending
                  ? 'sending... ✦'
                  : 'send it →'}
              </button>

            </form>
          )}


          {/* -----------------------------------------------
              Success message
          ------------------------------------------------ */}

          {sent && (
            <div className="contact-success">

              <span className="contact-success__heart">
                ♡
              </span>

              <strong>
                It's on its way!
              </strong>

              <p>
                Thanks for dropping me a line.
              </p>

              <span>
                I'll get back to you soon ✦
              </span>

            </div>
          )}

        </div>


        {/* =================================================
            ENVELOPE
        ================================================= */}

        <button
  type="button"
  className="contact-envelope"
  onClick={() => {
    if (opened) {
      setOpened(false);
      setWriting(false);
      setSent(false);
    } else {
      setOpened(true);
    }
  }}
  aria-label={opened ? 'Close contact envelope' : 'Open contact envelope'}
>

          <div className="contact-envelope__back" />


          <div className="contact-envelope__flap" />

          <div className="contact-envelope__front" />

        </button>

      </div>


      {/* =====================================================
          CLOSED STATE DOODLE
      ===================================================== */}

      {!opened && (
        <Doodle
          kind="note"
          text="drop me a line →"
          style={{
            bottom: '40%',
            right: '35%',
          }}
        />
      )}


      {/* =====================================================
          OPENED STATE HINT
      ===================================================== */}

      {opened && !writing && !sent && (
        <span className="contact-click-hint">
          click the note to write ✎
        </span>
      )}

    </div>
  );
}



/* =========================================================
   RIGHT PAGE
========================================================= */

export function ContactRight({ profile }) {
  const { contact } = profile;


  const links = [
    {
      label: 'Email',
      value: 'myyy emaillll',
      href: `mailto:${contact.email}`,
    },

    {
      label: 'LinkedIn',
      value: 'myyy linkedinnn',
      href: contact.linkedin,
    },

    {
      label: 'GitHub',
      value: 'myyy gittthubbb',
      href: contact.github,
    },

    {
      label: 'Codolio',
      value: 'myyyy codoliooo',
      href: contact.codolio,
    },

   {
  label: 'Resume',
  value: 'myyy resumeee',
  href: contact.resume,
}
  ];


  return (
    <div className="page page--contact-right">

      {/* Heading */}

      <div className="contact-right__top">

        <span>
          find me around the internet ✦
        </span>

        <h2>
          Let's stay
          <br />
          connected.
        </h2>

        <div className="contact-right__line" />

      </div>


      {/* Links */}

      <div className="contact-links">

        {links.map((link, index) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="contact-link-card"
          >

            <span className="contact-link-card__number">
              {String(index + 1).padStart(2, '0')}
            </span>

            <span className="contact-link-card__label">
              {link.label}
            </span>

            <span className="contact-link-card__value">
              {link.value}
            </span>

            <span className="contact-link-card__arrow">
              ↗
            </span>

          </a>
        ))}

      </div>


      {/* Bottom note */}

      <div className="contact-right__bottom">

        <span>
          no algorithms required, just say hi ♡
        </span>

      </div>

    </div>
  );
}