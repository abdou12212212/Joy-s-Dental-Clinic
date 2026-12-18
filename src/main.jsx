import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, CalendarDays, CheckCircle2, Clock3,
  HeartHandshake, Phone, ShieldCheck, Sparkles,
  Stethoscope, X, Menu, Instagram, MessageCircle, Smile
} from 'lucide-react';
import './style.css';

const PHONE = '213551850584';
const clinicAddress = 'حي 1406 مسكن، المبنى 87، بومرداس، الجزائر';

const services = [
  { icon: Smile, fr: 'Soins dentaires', ar: 'علاجات الأسنان', frText: 'Un accompagnement pour préserver votre santé bucco-dentaire.', arText: 'رعاية متكاملة للحفاظ على صحة أسنانك وفمك.' },
  { icon: Sparkles, fr: 'Esthétique du sourire', ar: 'تجميل الابتسامة', frText: 'Des solutions adaptées à vos besoins et à votre sourire.', arText: 'حلول تجميلية تناسب احتياجاتك وتمنحك ابتسامة جميلة.' },
  { icon: Stethoscope, fr: 'Orthodontie', ar: 'تقويم الأسنان', frText: 'Un suivi personnalisé pour l’alignement dentaire.', arText: 'متابعة مخصصة لتصحيح اصطفاف الأسنان.' },
  { icon: ShieldCheck, fr: 'Soins des gencives', ar: 'علاج اللثة', frText: 'Prévention et prise en charge de la santé gingivale.', arText: 'الوقاية والعناية بصحة اللثة.' },
];

function App() {
  const [lang, setLang] = useState('FR');
  const [menu, setMenu] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    reason: 'Consultation',
    date: ''
  });

  const ar = lang === 'AR';

  const t = ar ? {
    nav: ['الرئيسية', 'العيادة', 'التخصصات', 'اتصل بنا'],
    tag: 'عيادة متخصصة في طب الأسنان',
    headline: 'ابتسامتك تستحق\nعناية استثنائية.',
    desc: 'رعاية مريحة واهتمام بصحة فمك وأسنانك في بومرداس.',
    book: 'احجز موعدك',
    discover: 'اكتشف عيادتنا',
    proof1: 'رعاية واهتمام',
    proof2: 'الاستماع والثقة',
    services: 'تخصصاتنا',
    serviceKicker: 'نهتم بصحة ابتسامتك',
    sub: 'رعاية أسنان مصممة لتلبية احتياجاتك',
    about: 'العناية تبدأ بالثقة',
    aboutKicker: 'التزامنا',
    aboutText: 'في Joy’s Dental Clinic، نؤمن أن الرعاية الجيدة تبدأ بالاستماع إليك وشرح خيارات العلاج بوضوح، لنرافقك نحو ابتسامة صحية بثقة واطمئنان.',
    feature1: 'رعاية مخصصة لكل مريض',
    feature1Text: 'شروحات واضحة في كل مرحلة من مراحل العلاج.',
    feature2: 'فريق متعدد التخصصات',
    feature2Text: 'خبرات وكفاءات متنوعة تحت سقف عيادتنا.',
    more: 'اكتشف المزيد',
    team: 'فريق يهتم بابتسامتك',
    teamKicker: 'نحن هنا للاستماع إليك',
    teamText: 'فريق متعدد التخصصات يرافقك خلال مراحل العلاج، مع الحرص على راحتك والإجابة عن جميع أسئلتك.',
    appointment: 'اطلب موعداً',
    appointmentKicker: 'خطوتك الأولى نحو ابتسامة أجمل',
    formText: 'أرسل طلبك وسيتواصل معك فريقنا لتأكيد الموعد.',
    name: 'الاسم الكامل',
    phone: 'رقم الهاتف',
    reason: 'سبب الزيارة',
    date: 'التاريخ المفضل',
    send: 'إرسال الطلب عبر واتساب',
    note: 'يتم تأكيد المواعيد مباشرة من طرف العيادة.',
    placeholderName: 'أدخل اسمك الكامل',
    placeholderPhone: '05 XX XX XX XX',
    reasons: ['استشارة طبية', 'علاجات الأسنان', 'تقويم الأسنان', 'علاج اللثة', 'تجميل الأسنان', 'سبب آخر'],
    simple: 'سهل · سريع · مباشر',
    location: 'موقعنا',
    contactKicker: 'ابقَ على تواصل معنا',
    hours: 'أوقات العمل',
    hoursText: 'أوقات العمل متغيرة — يرجى التواصل مع العيادة.',
    contact: 'اتصل بنا',
    directions: 'احصل على الاتجاهات',
    footerClinic: 'العيادة',
    footerServices: 'التخصصات',
    footerAppointment: 'المواعيد',
    copyright: 'جميع الحقوق محفوظة.',
    wa: 'واتساب'
  } : {
    nav: ['Accueil', 'La clinique', 'Spécialités', 'Contact'],
    tag: 'Cabinet dentaire multidisciplinaire',
    headline: 'Votre sourire mérite\nune attention unique.',
    desc: 'Une prise en charge attentive pour votre santé bucco-dentaire à Boumerdès.',
    book: 'Prendre rendez-vous',
    discover: 'Découvrir la clinique',
    proof1: 'Soins attentifs',
    proof2: 'Écoute & confiance',
    services: 'Nos spécialités',
    serviceKicker: 'PRENDRE SOIN DE VOUS',
    sub: 'Des soins pensés autour de vos besoins',
    about: 'La confiance au cœur des soins',
    aboutKicker: 'NOTRE ENGAGEMENT',
    aboutText: 'Chez Joy’s Dental Clinic, nous pensons qu’un bon parcours de soins commence par l’écoute, des explications claires et un accompagnement adapté.',
    feature1: 'Une approche personnalisée',
    feature1Text: 'Des explications claires à chaque étape.',
    feature2: 'Une équipe pluridisciplinaire',
    feature2Text: 'Plusieurs compétences au sein du cabinet.',
    more: 'En savoir plus',
    team: 'Une équipe à votre écoute',
    teamKicker: 'À VOTRE ÉCOUTE',
    teamText: 'Une équipe pluridisciplinaire vous accompagne à chaque étape, avec une attention particulière portée à votre confort et à vos questions.',
    appointment: 'Demander un rendez-vous',
    appointmentKicker: 'UN PREMIER PAS VERS VOTRE SOURIRE',
    formText: 'Envoyez votre demande et notre équipe vous contactera pour confirmer.',
    name: 'Nom complet',
    phone: 'Téléphone',
    reason: 'Motif de visite',
    date: 'Date souhaitée',
    send: 'Envoyer via WhatsApp',
    note: 'Le rendez-vous est confirmé directement par la clinique.',
    placeholderName: 'Votre nom',
    placeholderPhone: '05 XX XX XX XX',
    reasons: ['Consultation', 'Soins dentaires', 'Orthodontie', 'Soins des gencives', 'Esthétique dentaire', 'Autre'],
    simple: 'Simple · Rapide · Direct',
    location: 'Nous trouver',
    contactKicker: 'RESTONS EN CONTACT',
    hours: 'Horaires',
    hoursText: 'Horaires variables — contactez la clinique.',
    contact: 'Nous contacter',
    directions: 'Voir l’itinéraire',
    footerClinic: 'La clinique',
    footerServices: 'Spécialités',
    footerAppointment: 'Rendez-vous',
    copyright: 'Tous droits réservés.',
    wa: 'WhatsApp'
  };

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();

    const msg = ar
      ? `مرحباً Joy's Dental Clinic، أود طلب موعد.\nالاسم: ${form.name}\nرقم الهاتف: ${form.phone}\nسبب الزيارة: ${form.reason}\nالتاريخ المفضل: ${form.date || 'يُحدد لاحقاً'}`
      : `Bonjour Joy's Dental Clinic, je souhaite demander un rendez-vous.\nNom: ${form.name}\nTéléphone: ${form.phone}\nMotif: ${form.reason}\nDate souhaitée: ${form.date || 'À convenir'}`;

    window.open(
      `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`,
      '_blank'
    );
  };

  const links = ['#home', '#clinic', '#services', '#contact'];

  return (
    <div className={ar ? 'app rtl' : 'app'} dir={ar ? 'rtl' : 'ltr'}>

      <header className="header">
        <a className="brand" href="#home">
          <span className="brandmark">✳</span>
          <span>
            <b>JOY’S</b>
            <strong>DENTAL CLINIC</strong>
            <small>{t.tag}</small>
          </span>
        </a>

        <nav className={menu ? 'nav open' : 'nav'}>
          {t.nav.map((n, i) => (
            <a onClick={() => setMenu(false)} href={links[i]} key={n}>
              {n}
            </a>
          ))}
        </nav>

        <div className="head-actions">
          <button className="lang" onClick={() => setLang(ar ? 'FR' : 'AR')}>
            {lang === 'FR' ? 'FR | AR' : 'AR | FR'}
          </button>

          <a className="btn small" href="#appointment">
            <CalendarDays size={16} />
            {t.book}
          </a>

          <button className="mobile-menu" onClick={() => setMenu(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span /> JOY’S DENTAL CLINIC · BOUMERDÈS
            </div>

            <h1>{t.headline.split('\n').map((s, i) => (
              <React.Fragment key={i}>
                {s}{i === 0 && <br />}
              </React.Fragment>
            ))}</h1>

            <p>{t.desc}</p>

            <div className="hero-actions">
              <a className="btn" href="#appointment">
                <CalendarDays size={18} />
                {t.book}
                <ArrowUpRight size={17} />
              </a>

              <a className="text-link" href="#clinic">
                {t.discover} <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="hero-proof">
              <span><ShieldCheck /> {t.proof1}</span>
              <span><HeartHandshake /> {t.proof2}</span>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=85"
              alt={ar ? 'عيادة أسنان حديثة' : 'Cabinet dentaire moderne'}
            />
            <div className="image-label">
              <span className="dot" />
              {ar ? 'صحتك أولويتنا' : 'Votre santé, notre priorité'}
            </div>
          </div>

          <div className="hero-orb" />
        </section>

        <section className="services section" id="services">
          <div className="section-head">
            <span className="kicker">{t.serviceKicker}</span>
            <h2>{t.services}</h2>
            <p>{t.sub}</p>
          </div>

          <div className="service-grid">
            {services.map(({ icon: Icon, fr, ar: arTitle, frText, arText }, i) => (
              <article className="service-card" key={fr}>
                <div className="service-icon"><Icon size={26} /></div>
                <span className="card-no">0{i + 1}</span>
                <h3>{ar ? arTitle : fr}</h3>
                <p>{ar ? arText : frText}</p>
                <a href="#appointment" aria-label={t.book}>
                  <ArrowUpRight size={18} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="clinic section" id="clinic">
          <div className="clinic-photo">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1100&q=85"
              alt={ar ? 'فضاء العناية بالأسنان' : 'Espace de soins dentaire'}
            />
            <div className="photo-stamp">
              JOY’S<br /><small>DENTAL CLINIC</small>
            </div>
          </div>

          <div className="clinic-copy">
            <span className="kicker">{t.aboutKicker}</span>
            <h2>{t.about}</h2>
            <p>{t.aboutText}</p>

            <div className="feature">
              <span><CheckCircle2 /></span>
              <div>
                <b>{t.feature1}</b>
                <small>{t.feature1Text}</small>
              </div>
            </div>

            <div className="feature">
              <span><CheckCircle2 /></span>
              <div>
                <b>{t.feature2}</b>
                <small>{t.feature2Text}</small>
              </div>
            </div>

            <a className="text-link" href="#contact">
              {t.more} <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

        <section className="team-band">
          <div>
            <span className="kicker">{t.teamKicker}</span>
            <h2>{t.team}</h2>
            <p>{t.teamText}</p>
          </div>

          <div className="team-symbol">✳</div>

          <div className="team-mini">
            <span>J</span><span>O</span><span>Y</span>
            <b>JOY’S DENTAL CLINIC</b>
          </div>
        </section>

        <section className="appointment section" id="appointment">
          <div className="appointment-info">
            <span className="kicker">{t.appointmentKicker}</span>
            <h2>{t.appointment}</h2>
            <p>{t.formText}</p>
            <div className="appointment-detail">
              <CalendarDays />
              <span>{t.simple}</span>
            </div>
          </div>

          <form onSubmit={submit}>
            <label>
              {t.name}
              <input
                required
                name="name"
                value={form.name}
                onChange={change}
                placeholder={t.placeholderName}
              />
            </label>

            <label>
              {t.phone}
              <input
                required
                name="phone"
                value={form.phone}
                onChange={change}
                placeholder={t.placeholderPhone}
                type="tel"
              />
            </label>

            <label>
              {t.reason}
              <select
                name="reason"
                value={form.reason}
                onChange={change}
              >
                {t.reasons.map((reason, i) => (
                  <option key={i} value={reason}>{reason}</option>
                ))}
              </select>
            </label>

            <label>
              {t.date}
              <input
                name="date"
                value={form.date}
                onChange={change}
                type="date"
              />
            </label>

            <button className="btn submit" type="submit">
              <MessageCircle size={18} />
              {t.send}
              <ArrowUpRight size={18} />
            </button>

            <small className="form-note">{t.note}</small>
          </form>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-title">
            <span className="kicker">{t.contactKicker}</span>
            <h2>{t.location}</h2>
            <p>{ar ? clinicAddress : 'Cité 1406 Logements, bâtiment 87, Boumerdès, Algérie'}</p>

            <a className="contact-line" href="tel:+213551850584">
              <Phone /> +213 551 85 05 84
            </a>

            <div className="contact-line">
              <Clock3 /> {t.hoursText}
            </div>

            <a
              className="btn"
              href="https://www.google.com/maps/search/?api=1&query=Joy%27s+Dental+Clinic+Boumerdes"
              target="_blank"
              rel="noreferrer"
            >
              {t.directions} <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="map">
            <iframe
              title={ar ? 'خريطة موقع العيادة' : "Carte Joy's Dental Clinic"}
              src="https://www.google.com/maps?q=Joy%27s%20Dental%20Clinic%20Boumerdes&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#home">
          <span className="brandmark">✳</span>
          <span>
            <b>JOY’S</b>
            <strong>DENTAL CLINIC</strong>
            <small>Boumerdès · Algérie</small>
          </span>
        </a>

        <div className="footer-links">
          <a href="#clinic">{t.footerClinic}</a>
          <a href="#services">{t.footerServices}</a>
          <a href="#appointment">{t.footerAppointment}</a>
        </div>

        <div className="social">
          <a href="https://www.instagram.com/dr_benhadj_djilali__farah/" target="_blank" rel="noreferrer" aria-label="Instagram">
            <Instagram />
          </a>
          <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <MessageCircle />
          </a>
        </div>

        <small>
          © {new Date().getFullYear()} Joy’s Dental Clinic. {t.copyright}
        </small>
      </footer>

      <a className="float-wa" href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer">
        <MessageCircle size={22} />
        <span>{t.wa}</span>
      </a>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
