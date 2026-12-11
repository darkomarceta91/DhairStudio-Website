import { useEffect, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import Button from '../components/Button';
import { SALON_INFO, SERVICES } from '../data/services';
import { useReveal } from '../hooks/useReveal';

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDateBosnian(isoDate) {
  if (!isoDate || !isoDate.includes('-')) {
    return isoDate;
  }
  const [year, month, day] = isoDate.split('-');
  return `${day}.${month}.${year}.`;
}

export default function Appointment({ preselectedService }) {
  const { ref, isVisible } = useReveal();
  const whatsappLinkRef = useRef(null);
  const today = getTodayDateString();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [submittedInquiry, setSubmittedInquiry] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
      setErrors((prev) => ({ ...prev, service: '' }));
      setSubmittedInquiry(null);
    }
  }, [preselectedService]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Molimo unesite vaše ime i prezime.';
    }

    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Molimo unesite broj telefona.';
    } else if (digitsOnly.length < 6) {
      nextErrors.phone = 'Molimo unesite ispravan broj telefona.';
    }

    if (!formData.service) {
      nextErrors.service = 'Molimo izaberite željenu uslugu.';
    }

    if (!formData.date) {
      nextErrors.date = 'Molimo izaberite željeni datum.';
    } else if (formData.date < today) {
      nextErrors.date = 'Datum ne može biti u prošlosti.';
    }

    if (!formData.time) {
      nextErrors.time = 'Molimo izaberite željeno vrijeme.';
    }

    return nextErrors;
  };

  const buildWhatsAppMessage = (data) => {
    const lines = [
      'Pozdrav D’Hair Studio BL,',
      'želim poslati upit za termin:',
      '',
      `Ime i prezime: ${data.fullName.trim()}`,
      `Broj telefona: ${data.phone.trim()}`,
      `Željena usluga: ${data.service}`,
      `Željeni datum: ${formatDateBosnian(data.date)}`,
      `Željeno vrijeme: ${data.time}`,
    ];

    if (data.notes.trim()) {
      lines.push(`Dodatna poruka: ${data.notes.trim()}`);
    }

    lines.push('', 'Molim za potvrdu dostupnosti termina. Hvala!');
    return lines.join('\n');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = buildWhatsAppMessage(formData);
    const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    setSubmittedInquiry({
      message,
      whatsappUrl,
      service: formData.service,
      date: formatDateBosnian(formData.date),
      time: formData.time,
    });
    setCopied(false);

    requestAnimationFrame(() => {
      if (whatsappLinkRef.current) {
        whatsappLinkRef.current.click();
      }
    });
  };

  const handleCopyMessage = async () => {
    if (!submittedInquiry || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(submittedInquiry.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedInquiry(null);
    setCopied(false);
  };

  const inputBaseClass =
    'w-full min-w-0 max-w-full border bg-white px-3.5 sm:px-4 py-2.5 sm:py-3.5 text-base sm:text-sm text-[#141416] placeholder:text-[#141416]/40 transition-colors focus:border-[#8E6D45] focus:outline-none focus:ring-1 focus:ring-[#8E6D45]';

  return (
    <section
      id="zakazivanje"
      className="overflow-x-hidden border-y border-[#C8A97E]/25 bg-[#FAF8F5] py-14 sm:py-24 lg:py-28 text-[#141416]"
    >
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-7 sm:px-10 lg:px-12 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 flex flex-col justify-between min-w-0">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#8A6A3E]">
                Upit za termin
              </p>

              <h2
                className="mt-2.5 sm:mt-4 text-[clamp(1.85rem,4vw,3.35rem)] font-normal leading-[1.12] tracking-[-0.01em] text-[#141416]"
                style={{ textWrap: 'balance' }}
              >
                Rezervišite svoj trenutak za ljepotu.
              </h2>

              <p className="mt-3 sm:mt-6 text-[14px] sm:text-base leading-[1.7] sm:leading-[1.8] text-[#141416]/80">
                Popunite kratki obrazac sa vašim željama, a mi ćemo pripremiti
                poruku za slanje putem WhatsApp-a direktno salonu.
              </p>
            </div>

            <div className="hidden lg:block mt-10 border-t border-[#C8A97E]/35 pt-8 space-y-5">
              <div>
                <h3 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#141416]">
                  Napomena o potvrdi termina
                </h3>
                <p className="mt-2 text-sm leading-[1.75] text-[#141416]/76">
                  Slanjem obrasca šaljete upit za željeni termin. Termin nije
                  automatski zakazan — potvrđen je tek nakon što vam salon
                  odgovori i potvrdi dostupnost.
                </p>
              </div>

              <div className="border-t border-[#C8A97E]/35 pt-5">
                <p className="text-xs tracking-[0.14em] uppercase text-[#141416]/60">
                  Direktan kontakt za upite
                </p>
                <a
                  href={SALON_INFO.phoneHref}
                  className="mt-1.5 inline-block text-lg font-medium text-[#141416] hover:text-[#8A6A3E] transition-colors tabular-nums"
                >
                  {SALON_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0">
            <div className="border border-[#C8A97E]/35 bg-white p-5 sm:p-10">
              {submittedInquiry ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div>
                    <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8E6D45]">
                      Upit je spreman za slanje
                    </p>
                    <h3 className="mt-2 text-2xl sm:text-3xl font-normal text-[#141416]">
                      Pošaljite poruku putem WhatsApp-a
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#141416]/78">
                      Vaš termin još nije potvrđen. Kliknite na dugme ispod kako
                      biste poslali pripremljenu poruku salonu na broj{' '}
                      <span className="font-semibold text-[#141416] tabular-nums">
                        {SALON_INFO.phoneDisplay}
                      </span>
                      . Termin je potvrđen tek nakon odgovora salona.
                    </p>
                  </div>

                  <div className="border border-[#141416]/12 bg-[#FAF8F5] p-4 sm:p-5">
                    <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#141416]/50">
                      Sadržaj poruke
                    </p>
                    <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[#141416]/85">
                      {submittedInquiry.message}
                    </pre>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      ref={whatsappLinkRef}
                      href={submittedInquiry.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2.5 bg-[#141416] px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#F7F4EF] hover:bg-[#2A2A2E] transition-colors shrink-0"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C8A97E] shrink-0" />
                      <span>Otvori WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-75 shrink-0" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 border border-[#141416]/25 bg-transparent px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#141416] hover:border-[#141416] transition-colors cursor-pointer shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#6B5335] shrink-0" />
                          <span>Kopirano</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 shrink-0" />
                          <span>Kopiraj poruku</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center px-4 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#141416]/65 hover:text-[#141416] transition-colors cursor-pointer shrink-0"
                    >
                      Izmijeni upit
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-medium tracking-[0.14em] uppercase text-[#141416]/80 mb-2"
                      >
                        Ime i prezime *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Vaše ime i prezime"
                        aria-invalid={Boolean(errors.fullName)}
                        className={`${inputBaseClass} ${
                          errors.fullName
                            ? 'border-[#9B2C2C]'
                            : 'border-[#141416]/18'
                        }`}
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1.5 text-xs text-[#9B2C2C]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="phone"
                        className="block text-xs font-medium tracking-[0.14em] uppercase text-[#141416]/80 mb-2"
                      >
                        Broj telefona *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="npr. 066 123 456"
                        aria-invalid={Boolean(errors.phone)}
                        className={`${inputBaseClass} ${
                          errors.phone
                            ? 'border-[#9B2C2C]'
                            : 'border-[#141416]/18'
                        }`}
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 text-xs text-[#9B2C2C]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-xs font-medium tracking-[0.14em] uppercase text-[#141416]/80 mb-2"
                    >
                      Željena usluga *
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.service)}
                      className={`${inputBaseClass} ${
                        errors.service
                          ? 'border-[#9B2C2C]'
                          : 'border-[#141416]/18'
                      }`}
                    >
                      <option value="">Izaberite uslugu</option>
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.name}>
                          {service.name}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p role="alert" className="mt-1.5 text-xs text-[#9B2C2C]">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label
                        htmlFor="date"
                        className="block text-xs font-medium tracking-[0.14em] uppercase text-[#141416]/80 mb-2"
                      >
                        Željeni datum *
                      </label>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        required
                        min={today}
                        value={formData.date}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.date)}
                        className={`${inputBaseClass} tabular-nums ${
                          errors.date
                            ? 'border-[#9B2C2C]'
                            : 'border-[#141416]/18'
                        }`}
                      />
                      {errors.date && (
                        <p role="alert" className="mt-1.5 text-xs text-[#9B2C2C]">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="time"
                        className="block text-xs font-medium tracking-[0.14em] uppercase text-[#141416]/80 mb-2"
                      >
                        Željeno vrijeme *
                      </label>
                      <input
                        id="time"
                        name="time"
                        type="time"
                        required
                        value={formData.time}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.time)}
                        className={`${inputBaseClass} tabular-nums ${
                          errors.time
                            ? 'border-[#9B2C2C]'
                            : 'border-[#141416]/18'
                        }`}
                      />
                      {errors.time && (
                        <p role="alert" className="mt-1.5 text-xs text-[#9B2C2C]">
                          {errors.time}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-xs font-medium tracking-[0.14em] uppercase text-[#141416]/80 mb-2"
                    >
                      Dodatna poruka (opcionalno)
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={2}
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Napišite dodatne napomene ili želje u vezi sa frizurom..."
                      className={`${inputBaseClass} resize-y border-[#141416]/18`}
                    />
                  </div>

                  <div className="pt-1 sm:pt-2">
                    <Button type="submit" variant="dark" className="w-full sm:w-auto">
                      POŠALJI UPIT ZA TERMIN
                    </Button>
                    <p className="mt-3 text-xs leading-relaxed text-[#141416]/65">
                      Nakon slanja otvara se WhatsApp sa pripremljenim upitom.
                      Termin je potvrđen isključivo nakon povratnog odgovora
                      salona.
                    </p>
                    <p className="mt-2 text-xs text-[#141416]/65 lg:hidden">
                      Direktan kontakt:{' '}
                      <a
                        href={SALON_INFO.phoneHref}
                        className="font-semibold text-[#141416] underline decoration-[#C8A97E] underline-offset-4 tabular-nums"
                      >
                        {SALON_INFO.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
