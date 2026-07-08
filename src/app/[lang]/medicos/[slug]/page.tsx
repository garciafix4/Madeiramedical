import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDoctorBySlug, getAllDoctors } from "@/lib/db/doctors";
import { getAllSpecialties } from "@/lib/db/specialties";
import { getSiteConfig } from "@/lib/db/config";
import { SITE as SITE_FALLBACK, DOCTORS_LIST as DOCTORS_FALLBACK } from "@/lib/content";
import { getDict } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  HeartPulse, CloudRain, HeartHandshake, Users, LifeBuoy, Baby,
  ShieldAlert, Shield, Scale, FileLock2, Gavel, Sparkles,
  Award, BadgeCheck, MonitorSmartphone, type LucideIcon,
} from "lucide-react";

const DOCTOR_GALLERY: Record<string, { src: string; alt: string; span?: string }[]> = {
  dra_aylin_santana_ortiz: [
    { src: "/doctors/dra_aylin_santana_gallery_1.jpg", alt: "Dra. Aylin Santana — consulta con paciente y equipo especializado", span: "md:col-span-2" },
    { src: "/doctors/dra_aylin_santana_gallery_2.jpg", alt: "Dra. Aylin Santana — atención pediátrica, midiendo crecimiento infantil" },
    { src: "/doctors/dra_aylin_santana_gallery_3.jpg", alt: "Dra. Aylin Santana — consulta familiar con mamá e hija", span: "md:col-span-2" },
  ],
};

// Rich CV profiles (optional, per-doctor). Rendered as extra sections on the
// individual page when present. Same pattern as DOCTOR_GALLERY / DOCTOR_LOGOS.
type Help = { t: string; d: string };
type QA = { q: string; a: string };
type Profile = {
  bio: string;
  bioEn: string;
  cedulas?: string;
  yearsExp?: string;
  helpClinica: Help[];
  helpClinicaEn: Help[];
  helpForense: Help[];
  helpForenseEn: Help[];
  faqPaciente: QA[];
  faqPacienteEn: QA[];
  formacion: string[];
  formacionEn: string[];
  especialidades: string[];
  especialidadesEn: string[];
  certificaciones: string[];
  certificacionesEn: string[];
  experiencia: string[];
  experienciaEn: string[];
};

const DOCTOR_PROFILE: Record<string, Profile> = {
  dra_sindy_adriana_castillo_vera: {
    cedulas: "75384 · 6271572",
    yearsExp: "+15",
    helpClinica: [
      { t: "Ansiedad y ataques de pánico", d: "Recupera la calma con herramientas que sí funcionan en tu día a día." },
      { t: "Depresión y duelo", d: "Un acompañamiento cálido para volver a sentirte tú." },
      { t: "Trauma y estrés postraumático", d: "Procesa lo que viviste sin que siga doliendo." },
      { t: "Terapia de pareja", d: "Reconecten y aprendan a comunicarse de otra forma." },
      { t: "Adicciones", d: "Apoyo real y sin juicios en tu proceso de recuperación." },
      { t: "Niñas, niños y adolescentes", d: "Acompañamiento sensible para cada etapa." },
    ],
    helpClinicaEn: [
      { t: "Anxiety & panic attacks", d: "Regain calm with tools that actually work day to day." },
      { t: "Depression & grief", d: "Warm support to feel like yourself again." },
      { t: "Trauma & PTSD", d: "Process what you lived through without the constant pain." },
      { t: "Couples therapy", d: "Reconnect and learn to communicate differently." },
      { t: "Addictions", d: "Real, judgment-free support in your recovery." },
      { t: "Children & teens", d: "Sensitive guidance for every stage." },
    ],
    helpForense: [
      { t: "Violencia vicaria", d: "Evalúo y documento el daño cuando te lastiman a través de tus hijas e hijos." },
      { t: "Violencia familiar y de género", d: "Peritaje psicológico que aporta sustento técnico a tu caso ante el juez." },
      { t: "Custodia y alienación parental", d: "Valoración de idoneidad parental, siempre cuidando los derechos de niñas, niños y adolescentes." },
      { t: "Delitos sexuales", d: "Evaluación victimológica con perspectiva de género, de derechos humanos y trato digno." },
      { t: "Credibilidad del testimonio", d: "Dictámenes especializados para juicios de oralidad." },
      { t: "Reparación integral del daño", d: "Sustento psicológico para tu proyecto de vida." },
    ],
    helpForenseEn: [
      { t: "Vicarious violence", d: "I assess and document harm when you're hurt through your daughters and sons." },
      { t: "Family & gender violence", d: "Psychological expert report that provides technical support for your case before the judge." },
      { t: "Custody & parental alienation", d: "Parental fitness assessment, always safeguarding the rights of children and adolescents." },
      { t: "Sexual offenses", d: "Victimological evaluation with a gender and human-rights lens, and dignified care." },
      { t: "Testimony credibility", d: "Specialized reports for oral trials." },
      { t: "Comprehensive redress of harm", d: "Psychological backing for your life project." },
    ],
    faqPaciente: [
      { q: "¿Qué es la violencia vicaria?", a: "Es cuando un agresor te hace daño a través de tus hijos, usándolos para causarte sufrimiento. Si lo estás viviendo, puedo evaluarlo y elaborar un dictamen con validez legal para tu caso." },
      { q: "¿Qué es la alienación parental?", a: "Es cuando uno de los padres manipula al hijo para dañar su vínculo con el otro. Realizo valoraciones de la dinámica familiar que pueden presentarse ante el juez de lo familiar." },
      { q: "¿Cómo sé si necesito ayuda con la ansiedad?", a: "Si sientes preocupación constante, te cuesta dormir, tienes ataques de pánico o evitas situaciones por miedo, vale la pena una valoración. Trabajamos con ACT y mindfulness para que recuperes el control." },
      { q: "¿Atiendes en línea?", a: "Sí. Doy terapia en línea para toda la República y el extranjero, además de consulta presencial en mi consultorio de Madeira Medical, en Versalles." },
    ],
    faqPacienteEn: [
      { q: "What is vicarious violence?", a: "It's when an abuser hurts you through your children, using them to cause you pain. If you're living this, I can assess it and prepare a legally-valid expert report for your case." },
      { q: "What is parental alienation?", a: "It's when one parent manipulates a child to damage their bond with the other parent. I assess family dynamics with reports that can be presented to the family court." },
      { q: "How do I know if I need help with anxiety?", a: "If you feel constant worry, struggle to sleep, have panic attacks or avoid situations out of fear, an assessment is worth it. We work with ACT and mindfulness so you regain control." },
      { q: "Do you offer online sessions?", a: "Yes. I provide online therapy across Mexico and abroad, plus in-person visits at my office at Madeira Medical in Versalles." },
    ],
    bio:
      "Maestra en Psicoterapia Integrativa y en Psicología Forense y Jurídica (en titulación), psicóloga clínica y perito psicológico forense con más de 15 años de trayectoria entre la consulta, la docencia universitaria y los tribunales. Acompaño procesos emocionales con un enfoque humano e integrativo —Terapia de Aceptación y Compromiso (ACT) y mindfulness— y, como perito adscrita, elaboro dictámenes psicológicos con validez legal para casos de violencia, custodia y delitos. Atiendo de forma presencial en Versalles, Puerto Vallarta, y en línea.",
    bioEn:
      "Master in Integrative Psychotherapy and in Forensic & Legal Psychology (thesis in progress), clinical psychologist and forensic psychology expert witness with over 15 years of experience across private practice, university teaching and the courts. I support emotional processes with a human, integrative approach —Acceptance and Commitment Therapy (ACT) and mindfulness— and, as a court-appointed expert, I prepare legally-valid psychological reports for cases of violence, custody and offenses. Available in person in Versalles, Puerto Vallarta, and online.",
    formacion: [
      "Maestría en Psicología Forense y Jurídica — en proceso de titulación",
      "Maestría en Psicoterapia Integrativa — Instituto Matatipac",
      "Licenciatura en Psicología — Universidad de Guadalajara (UDG)",
      "Diplomado en Terapia de Aceptación y Compromiso (ACT) y Mindfulness — Instituto Albert Ellis, Argentina",
      "Diplomado en Psicología Jurídica — UDG",
      "Diplomado en Peritajes Psicológicos — Centro Integral de Psicología de Tepic",
      "Licenciatura en Educación Primaria — Colegio Técnico Decroly",
    ],
    formacionEn: [
      "Master's in Forensic & Legal Psychology — thesis in progress",
      "Master's in Integrative Psychotherapy — Instituto Matatipac",
      "Bachelor's in Psychology — University of Guadalajara (UDG)",
      "Diploma in Acceptance and Commitment Therapy (ACT) & Mindfulness — Albert Ellis Institute, Argentina",
      "Diploma in Legal Psychology — UDG",
      "Diploma in Psychological Expert Reports — Centro Integral de Psicología, Tepic",
      "Bachelor's in Primary Education — Colegio Técnico Decroly",
    ],
    especialidades: [
      "Psicología Forense y Delitos Sexuales",
      "Psicología Jurídica",
    ],
    especialidadesEn: [
      "Forensic Psychology & Sexual Offenses",
      "Legal Psychology",
    ],
    certificaciones: [
      "Documentación efectiva del Protocolo de Estambul — Grupo PERMA",
      "Guías de pruebas periciales — Suprema Corte de Justicia de la Nación",
      "El perito en los juicios de oralidad",
      "Procesamiento del delito de feminicidio — Asesores Legales Forenses",
      "Evaluación pericial en psicología y psiquiatría — Grupo PERMA",
      "Credibilidad del testimonio — Grupo PERMA",
      "Evaluación victimológica forense",
      "Violencia vicaria, una mirada clínica",
      "Falsas memorias y su impacto en casos judiciales",
      "Entrevista forense — técnica de caja de arena",
      "Acompañamiento psicológico a niñas, niños y adolescentes en procesos legales",
      "Reparación integral del daño: proyecto de vida",
      "Trastorno de estrés postraumático y pruebas psicológicas para el trauma",
      "Curso de adicciones avalado por CISAME Puerto Vallarta",
      "Psicofarmacología — EDUCAR CDMX",
      "Relación intestino-cerebro y psiconutrición",
      "Curso Taller de Indicios — SEMEFO",
      "Informática forense — Tribunal de Justicia de Guadalajara",
      "Actualización en la Clasificación Internacional de Enfermedades CIE-11",
      "Miembro activo del Colegio de Psicólogos de Guadalajara",
    ],
    certificacionesEn: [
      "Effective documentation of the Istanbul Protocol — Grupo PERMA",
      "Expert evidence guidelines — Supreme Court of Justice of Mexico",
      "The expert witness in oral trials",
      "Femicide case processing — Forensic Legal Advisors",
      "Forensic evaluation in psychology and psychiatry — Grupo PERMA",
      "Testimony credibility — Grupo PERMA",
      "Forensic victimological assessment",
      "Vicarious violence: a clinical perspective",
      "False memories and their impact on judicial cases",
      "Forensic interviewing — sandbox technique",
      "Psychological support for children and adolescents in legal proceedings",
      "Comprehensive redress of harm: life project",
      "Post-traumatic stress disorder and psychological trauma testing",
      "Addictions course endorsed by CISAME Puerto Vallarta",
      "Psychopharmacology — EDUCAR CDMX",
      "Gut-brain axis and psychonutrition",
      "Forensic evidence workshop — SEMEFO",
      "Forensic informatics — Guadalajara Court of Justice",
      "ICD-11 International Classification of Diseases update",
      "Active member of the Guadalajara College of Psychologists",
    ],
    experiencia: [
      "Psicoterapeuta clínica, educativa y jurídica-forense (práctica actual)",
      "Perito psicológico adscrita — casos de familia, penal y violencia",
      "Docente — Universidad Vizcaya de Puerto Vallarta",
      "Docente — CECYTEJ 07, Puerto Vallarta",
      "Coordinadora — Colegio México Americano",
      "Psicóloga — Centro de Rehabilitación de Enfermos en Adicciones (CREAD)",
      "Capacitadora externa — Secretaría del Trabajo y Previsión Social (STPS)",
    ],
    experienciaEn: [
      "Clinical, educational and legal-forensic psychotherapist (current practice)",
      "Court-appointed psychological expert — family, criminal and violence cases",
      "Lecturer — Universidad Vizcaya de Puerto Vallarta",
      "Lecturer — CECYTEJ 07, Puerto Vallarta",
      "Coordinator — Colegio México Americano",
      "Psychologist — Addiction Rehabilitation Center (CREAD)",
      "External trainer — Ministry of Labor and Social Welfare (STPS)",
    ],
  },
};

export const revalidate = 3600;

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateStaticParams() {
  const doctorsFromDb = await getAllDoctors().catch(() => []);
  const doctors = doctorsFromDb.length > 0 ? doctorsFromDb : DOCTORS_FALLBACK;
  const langs = ["es", "en"];
  return langs.flatMap((lang) => doctors.map((doctor) => ({ lang, slug: doctor.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const doctorFromDb = await getDoctorBySlug(slug).catch(() => null);
  const doctor = doctorFromDb ?? DOCTORS_FALLBACK.find((d) => d.slug === slug) ?? null;
  if (!doctor) return {};

  const isEn = lang === "en";
  const title = isEn
    ? `${doctor.name} — ${doctor.specialty} | Madeira Medical Group Puerto Vallarta`
    : `${doctor.name} — ${doctor.specialty} | Madeira Medical Group Puerto Vallarta`;

  const description = isEn
    ? `${doctor.name}, specialist in ${doctor.specialty} at Madeira Medical Group, Puerto Vallarta. ${doctor.services.slice(0, 3).join(", ")}. Call ${doctor.phone}.`
    : `${doctor.name}, especialista en ${doctor.specialty} en Madeira Medical Group, Puerto Vallarta. ${doctor.services.slice(0, 3).join(", ")}. Tel: ${doctor.phone}.`;

  const url = `https://madeiramedicalgroup.com/${lang}/medicos/${slug}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      type: "profile",
      locale: isEn ? "en_US" : "es_MX",
      siteName: "Madeira Medical Group",
      images: [
        {
          url: `https://madeiramedicalgroup.com${doctor.photo}`,
          width: 800,
          height: 800,
          alt: doctor.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`https://madeiramedicalgroup.com${doctor.photo}`],
    },
    alternates: {
      canonical: url,
      languages: {
        es: `https://madeiramedicalgroup.com/es/medicos/${slug}`,
        en: `https://madeiramedicalgroup.com/en/medicos/${slug}`,
        "x-default": `https://madeiramedicalgroup.com/es/medicos/${slug}`,
      },
    },
    robots: { index: true, follow: true },
  };
}

export default async function DoctorPage({ params }: Props) {
  const { lang, slug } = await params;
  const [doctorFromDb, SPECIALTIES_MAP, siteConfig] = await Promise.all([
    getDoctorBySlug(slug).catch(() => null),
    getAllSpecialties().catch(() => []),
    getSiteConfig("SITE").catch(() => null),
  ]);
  const doctorFallback = DOCTORS_FALLBACK.find((d) => d.slug === slug) ?? null;
  const doctor = doctorFromDb ?? (doctorFallback ? { ...doctorFallback, id: slug, lang: "es", active: true, created_at: "", updated_at: "" } : null);
  if (!doctor) notFound();

  // Photo overrides — updated photos (Jun 2026)
  const PHOTO_OVERRIDES: Record<string, string> = {
    dr_diego_alejandro_arce_lopez: "/doctors/dr_diego_alejandro_arce_lopez_v2.jpg",
    dr_carlos_omar_zuniga_reyes: "/doctors/dr_carlos_omar_zuniga_reyes_v2.jpg",
    dra_aylin_santana_ortiz: "/doctors/dra_aylin_santana_ortiz_v2.jpg",
    dra_sindy_adriana_castillo_vera: "/doctors/dra_sindy_adriana_castillo_vera_v2.jpg",
    bios_lab: "/doctors/bios_lab_v2.png",
    dra_roxana_proviquer: "/doctors/proviquer_v2.png",
  };
  if (PHOTO_OVERRIDES[doctor.slug]) {
    doctor.photo = PHOTO_OVERRIDES[doctor.slug];
  }

  const SITE = { ...SITE_FALLBACK, ...(siteConfig ?? {}) };

  const d = getDict(lang);
  const isEn = lang === "en";

  // ── JSON-LD Schema: Physician ──────────────────────────────────
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: doctor.name,
    description: `${doctor.specialty}${doctor.services.length ? ". " + doctor.services.join(", ") : ""}`,
    image: `https://madeiramedicalgroup.com${doctor.photo}`,
    telephone: doctor.phone,
    url: `https://madeiramedicalgroup.com/${lang}/medicos/${slug}`,
    medicalSpecialty: doctor.specialty,
    ...(doctor.services.length > 0 && {
      availableService: doctor.services.map((s) => ({
        "@type": "MedicalTherapy",
        name: s,
      })),
    }),
    memberOf: {
      "@type": "MedicalOrganization",
      name: SITE.name,
      url: `https://madeiramedicalgroup.com/${lang}`,
      telephone: SITE.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Havre #239-101",
        addressLocality: "Puerto Vallarta",
        addressRegion: "Jalisco",
        postalCode: "48310",
        addressCountry: "MX",
      },
    },
    worksFor: {
      "@type": "MedicalClinic",
      name: SITE.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Havre #239-101",
        addressLocality: "Puerto Vallarta",
        addressRegion: "Jalisco",
        postalCode: "48310",
        addressCountry: "MX",
      },
    },
    // BreadcrumbList for rich results
    breadcrumb: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Madeira Medical Group",
          item: `https://madeiramedicalgroup.com/${lang}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: isEn ? "Doctors" : "Médicos",
          item: `https://madeiramedicalgroup.com/${lang}#medicos`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: doctor.name,
          item: `https://madeiramedicalgroup.com/${lang}/medicos/${slug}`,
        },
      ],
    },
  };

  const whatsappMsg = isEn
    ? `Hello, I'd like to book an appointment with ${doctor.name}`
    : `Hola, quiero agendar una cita con ${doctor.name}`;

  const whatsappHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(whatsappMsg)}`;
  const phoneClean = doctor.phone.replace(/[\s\-]/g, "");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WhatsAppButton />
      <Navbar d={d} />

      <div className="min-h-screen font-sans" style={{ backgroundColor: "#f0f9ff" }}>
        {/* ── HERO ──────────────────────────────────────────────── */}
        <div style={{ background: "linear-gradient(135deg, #012030 0%, #023047 60%, #046b9f 100%)" }} className="pt-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid md:grid-cols-2 gap-10 items-center">

              {/* Photo */}
              <div className="relative mx-auto w-64 h-64 md:w-80 md:h-80 rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/10">
                <Image
                  src={doctor.photo}
                  alt={doctor.name}
                  fill
                  className="object-cover"
                  style={{ objectPosition: slug === "dra_sindy_adriana_castillo_vera" ? "center 42%" : "center top" }}
                  priority
                  sizes="(max-width: 768px) 256px, 320px"
                />
              </div>

              {/* Info */}
              <div>
                {/* Breadcrumb */}
                <nav className="text-white/40 text-xs mb-4 flex items-center gap-1.5">
                  <Link href={`/${lang}`} className="hover:text-white/70 transition-colors">
                    {SITE.name}
                  </Link>
                  <span>/</span>
                  <Link href={`/${lang}#medicos`} className="hover:text-white/70 transition-colors">
                    {isEn ? "Doctors" : "Médicos"}
                  </Link>
                  <span>/</span>
                  <span className="text-white/60">{doctor.name}</span>
                </nav>

                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
                  style={{ backgroundColor: "rgba(4,107,159,0.5)", color: "#fff", border: "1px solid rgba(255,255,255,0.15)" }}
                >
                  {slug === "dra_sindy_adriana_castillo_vera"
                    ? (isEn ? "A safe space for you" : "Un espacio seguro para ti")
                    : doctor.specialty}
                </span>

                <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 leading-tight">
                  {doctor.name}
                </h1>

                {slug === "dra_sindy_adriana_castillo_vera" ? (
                  <>
                    <p className="text-lg md:text-xl font-semibold text-white mb-3 leading-snug">
                      {isEn ? "Sometimes life puts us through difficult times" : "En algunas ocasiones, la vida nos hace pasar por situaciones difíciles"}
                    </p>
                    <p className="text-white/75 text-[15px] md:text-base leading-relaxed mb-3 max-w-xl">
                      {isEn
                        ? "Anxiety that won't let go, grief, relationship struggles, or a legal process of violence or custody that's overwhelming you. You don't have to face it alone — I'll walk beside you with warmth, no judgment, and professional and legal backing when your case needs it."
                        : "Ansiedad que no te suelta, un duelo, problemas de pareja, o un proceso legal de violencia o custodia que te está rebasando. No tienes que enfrentarlo solo. Te acompaño con calidez, sin juicios y, cuando tu caso lo necesita, con el respaldo profesional y legal de un peritaje."}
                    </p>
                    <p className="text-white/55 text-xs mb-2 flex items-center gap-2">
                      📍 {SITE.address}
                    </p>
                  </>
                ) : (
                  <p className="text-white/60 text-sm mb-2 flex items-center gap-2">
                    📍 {SITE.address}
                  </p>
                )}

                {/* Specialty hub links */}
                {(() => {
                  const doctorSpecs = SPECIALTIES_MAP.filter((spec) =>
                    spec.doctor_slugs.includes(slug)
                  );
                  if (doctorSpecs.length === 0) return null;
                  return (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {doctorSpecs.map((spec) => (
                        <Link
                          key={spec.slug}
                          href={`/${lang}/especialidades/${spec.slug}`}
                          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium transition-all hover:opacity-80"
                          style={{
                            backgroundColor: "rgba(4,107,159,0.3)",
                            color: "#e0f2fe",
                            border: "1px solid rgba(255,255,255,0.15)",
                          }}
                        >
                          {isEn ? spec.name_en : spec.name}
                        </Link>
                      ))}
                    </div>
                  );
                })()}

                <div className="flex flex-col sm:flex-row gap-3 mt-6">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105"
                    style={{ backgroundColor: "#25D366", color: "#fff" }}
                  >
                    💬 {isEn ? "Book on WhatsApp" : "Agendar por WhatsApp"}
                  </a>
                  <a
                    href={`tel:${phoneClean}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border transition-all hover:bg-white/10"
                    style={{ borderColor: "rgba(255,255,255,0.25)", color: "#fff" }}
                  >
                    📞 {doctor.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Wave */}
          <svg viewBox="0 0 1440 40" className="w-full block" style={{ display: "block" }}>
            <path d="M0,20 C360,40 1080,0 1440,20 L1440,40 L0,40 Z" fill="#f0f9ff" />
          </svg>
        </div>

        {/* ── SERVICES ──────────────────────────────────────────── */}
        {doctor.services.length > 0 && (
          <section className="py-16 px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-8" style={{ color: "#023047" }}>
                {isEn ? "Services" : "Servicios"}
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {doctor.services.map((service, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl px-5 py-4 shadow-sm flex items-start gap-3"
                  >
                    <span
                      className="mt-1 shrink-0 w-2 h-2 rounded-full"
                      style={{ backgroundColor: "#046b9f", marginTop: "7px" }}
                    />
                    <span className="text-sm text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── PROFILE (UX) ──────────────────────────────────────── */}
        {DOCTOR_PROFILE[slug] && (() => {
          const p = DOCTOR_PROFILE[slug];
          const helpClinica = isEn ? p.helpClinicaEn : p.helpClinica;
          const helpForense = isEn ? p.helpForenseEn : p.helpForense;
          const faqPaciente = isEn ? p.faqPacienteEn : p.faqPaciente;
          const formacion = isEn ? p.formacionEn : p.formacion;
          const especialidades = isEn ? p.especialidadesEn : p.especialidades;
          const certificaciones = isEn ? p.certificacionesEn : p.certificaciones;
          const experiencia = isEn ? p.experienciaEn : p.experiencia;
          const clinicIcons: LucideIcon[] = [HeartPulse, CloudRain, HeartHandshake, Users, LifeBuoy, Baby];
          const forenseIcons: LucideIcon[] = [ShieldAlert, Shield, Scale, FileLock2, Gavel, HeartHandshake];
          const stats: { Icon: LucideIcon; n: string; l: string }[] = [
            { Icon: Award, n: p.yearsExp ?? "", l: isEn ? "Years of experience" : "Años de experiencia" },
            { Icon: BadgeCheck, n: "6", l: isEn ? "Professional licenses" : "Cédulas profesionales" },
            { Icon: Scale, n: isEn ? "Court" : "Perito", l: isEn ? "Court-appointed expert" : "Adscrita a tribunales" },
            { Icon: MonitorSmartphone, n: isEn ? "In-person + Online" : "Presencial + Online", l: isEn ? "In Versalles & remote" : "En Versalles y en línea" },
          ];
          const waHelp = (topic: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent((isEn ? "Hi Sindy, I'd like help with: " : "Hola Sindy, me gustaría apoyo con: ") + topic)}`;
          return (
            <>
              {/* ¿En qué te puedo ayudar? */}
              <section className="px-4 py-14">
                <div className="max-w-5xl mx-auto">
                  <div className="text-center mb-10">
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.22em] mb-3" style={{ backgroundColor: "#046b9f15", color: "#046b9f" }}>
                      {isEn ? "Areas of support" : "Áreas de apoyo"}
                    </span>
                    <h2 className="text-2xl md:text-[2rem] font-bold mb-2 leading-tight" style={{ color: "#023047" }}>
                      {isEn ? "How I can help you" : "¿En qué te puedo ayudar?"}
                    </h2>
                    <p className="text-gray-500 text-sm max-w-xl mx-auto">
                      {isEn ? "Two paths under one roof: your emotional well-being and legal support when you need it." : "Dos caminos bajo un mismo techo: tu bienestar emocional y el respaldo legal cuando lo necesitas."}
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-3xl shadow-sm p-7 md:p-8 border border-slate-100">
                      <div className="flex items-center gap-3 mb-6">
                        <span className="grid place-items-center w-11 h-11 rounded-2xl" style={{ backgroundColor: "#e0f2fe" }}>
                          <HeartPulse size={22} style={{ color: "#046b9f" }} strokeWidth={2} />
                        </span>
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: "#046b9f" }}>{isEn ? "Therapy & well-being" : "Terapia y bienestar"}</p>
                          <p className="font-bold text-lg leading-tight" style={{ color: "#023047" }}>{isEn ? "Clinical psychology" : "Psicología clínica"}</p>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        {helpClinica.map((h, i) => {
                          const Ic = clinicIcons[i] ?? Sparkles;
                          return (
                            <div key={i} className="flex items-start gap-3.5 rounded-xl p-2.5 -mx-2.5 transition-colors hover:bg-sky-50/70">
                              <span className="grid place-items-center w-9 h-9 rounded-xl shrink-0 mt-0.5" style={{ backgroundColor: "#f0f9ff" }}>
                                <Ic size={18} style={{ color: "#046b9f" }} strokeWidth={1.9} />
                              </span>
                              <div>
                                <p className="font-semibold text-[15px]" style={{ color: "#023047" }}>{h.t}</p>
                                <p className="text-[13px] text-gray-500 leading-snug">{h.d}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <div className="rounded-3xl shadow-lg p-7 md:p-8 relative overflow-hidden" style={{ background: "linear-gradient(160deg,#012030 0%,#023047 70%,#034b6b 100%)" }}>
                      <div className="absolute -right-10 -top-10 w-44 h-44 rounded-full" style={{ border: "28px solid rgba(255,255,255,0.04)" }} />
                      <div className="flex items-center gap-3 mb-6 relative">
                        <span className="grid place-items-center w-11 h-11 rounded-2xl" style={{ backgroundColor: "rgba(255,255,255,0.1)" }}>
                          <Scale size={22} style={{ color: "#cfe8f7" }} strokeWidth={2} />
                        </span>
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: "#7fc4e8" }}>{isEn ? "Forensic & legal" : "Forense y legal"}</p>
                          <p className="font-bold text-lg leading-tight text-white">{isEn ? "When you need legal backing" : "Cuando necesitas respaldo legal"}</p>
                        </div>
                      </div>
                      <div className="space-y-1.5 relative">
                        {helpForense.map((h, i) => {
                          const Ic = forenseIcons[i] ?? Sparkles;
                          return (
                            <div key={i} className="flex items-start gap-3.5 rounded-xl p-2.5 -mx-2.5 transition-colors hover:bg-white/5">
                              <span className="grid place-items-center w-9 h-9 rounded-xl shrink-0 mt-0.5" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
                                <Ic size={18} style={{ color: "#7fc4e8" }} strokeWidth={1.9} />
                              </span>
                              <div>
                                <p className="font-semibold text-[15px] text-white">{h.t}</p>
                                <p className="text-[13px] text-white/55 leading-snug">{h.d}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Diferenciador — psicóloga clínica especializada */}
              <section className="px-4">
                <div className="max-w-4xl mx-auto">
                  <div className="rounded-3xl px-8 py-10 md:px-14 md:py-12 relative overflow-hidden" style={{ background: "linear-gradient(135deg,#012030 0%,#023047 70%,#034b6b 100%)" }}>
                    <div className="absolute -right-10 -top-10 w-44 h-44 rounded-full" style={{ border: "28px solid rgba(255,255,255,0.04)" }} />
                    <div className="relative">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.22em] mb-4" style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "#7fc4e8" }}>
                        <BadgeCheck size={13} strokeWidth={2.2} />
                        {isEn ? "Why specialization matters" : "Por qué importa la especialización"}
                      </span>
                      <h2 className="text-white text-xl md:text-2xl font-bold leading-snug mb-3 max-w-2xl">
                        {isEn ? "The difference of a specialized clinical psychologist" : "La diferencia de una psicóloga clínica especializada"}
                      </h2>
                      <p className="text-white/70 text-[15px] leading-relaxed max-w-2xl">
                        {isEn
                          ? "A university degree prepares a general psychologist. Practicing as a clinical psychologist requires a specialty and postgraduate training, plus multidisciplinary work — referring and collaborating as a team with other specialties to care for you as a whole."
                          : "Al egresar de la universidad, la formación es la de un psicólogo general. Ejercer como psicóloga clínica exige una especialidad y un posgrado, y un trabajo multidisciplinario: canalizar y colaborar en equipo con otras especialidades para acompañarte de forma integral."}
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Cómo trabajo */}
              <section className="px-4 py-14">
                <div className="max-w-4xl mx-auto">
                  <div className="text-center mb-10">
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.22em] mb-3" style={{ backgroundColor: "#046b9f15", color: "#046b9f" }}>
                      {isEn ? "Simple process" : "Proceso simple"}
                    </span>
                    <h2 className="text-2xl md:text-[2rem] font-bold leading-tight" style={{ color: "#023047" }}>
                      {isEn ? "How it works" : "Cómo trabajo"}
                    </h2>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-5 relative">
                    {[
                      { n: "01", t: isEn ? "First contact" : "Primer contacto", d: isEn ? "Write to me on WhatsApp, tell me your situation and we book your first session — in person or online." : "Me escribes por WhatsApp, me cuentas tu situación y agendamos la primera sesión, presencial o en línea." },
                      { n: "02", t: isEn ? "Assessment" : "Valoración", d: isEn ? "We review your case. If it's clinical, we set a plan; if it's forensic, the studies and timelines for the report." : "Revisamos tu caso. Si es clínico, definimos un plan; si es forense, los estudios y tiempos del dictamen." },
                      { n: "03", t: isEn ? "Support" : "Acompañamiento", d: isEn ? "We move forward together: ongoing therapy or delivery of your expert report with professional backing." : "Avanzamos juntos: terapia continua o entrega de tu peritaje con respaldo profesional." },
                    ].map((s, i) => (
                      <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 transition-all hover:shadow-md hover:-translate-y-1">
                        <div className="grid place-items-center w-11 h-11 rounded-full mb-4 font-bold text-sm text-white" style={{ background: "linear-gradient(135deg,#046b9f,#023047)" }}>{s.n}</div>
                        <p className="font-bold mb-1.5" style={{ color: "#023047" }}>{s.t}</p>
                        <p className="text-[13px] text-gray-500 leading-snug">{s.d}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* FAQ paciente */}
              <section className="px-4 pb-4">
                <div className="max-w-3xl mx-auto">
                  <h2 className="text-2xl md:text-[2rem] font-bold mb-8 text-center leading-tight" style={{ color: "#023047" }}>
                    {isEn ? "Questions people often ask me" : "Preguntas que muchos me hacen"}
                  </h2>
                  <div className="space-y-3">
                    {faqPaciente.map((item, i) => (
                      <details key={i} className="group rounded-2xl border border-slate-100 overflow-hidden bg-white shadow-sm">
                        <summary className="flex items-center justify-between gap-4 px-6 py-4 cursor-pointer select-none font-semibold text-[15px] list-none" style={{ color: "#023047" }}>
                          {item.q}
                          <span className="grid place-items-center shrink-0 w-7 h-7 rounded-full text-lg leading-none transition-transform duration-200 group-open:rotate-45" style={{ backgroundColor: "#e0f2fe", color: "#046b9f" }} aria-hidden>+</span>
                        </summary>
                        <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-slate-100 pt-3">{item.a}</div>
                      </details>
                    ))}
                  </div>
                </div>
              </section>

              {/* Quién te acompaña — trust (bio + stats + credenciales, al final) */}
              <section className="px-4 py-14 mt-10" style={{ backgroundColor: "#e8f4fb" }}>
                <div className="max-w-3xl mx-auto">
                  <div className="text-center mb-7">
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.22em] mb-3" style={{ backgroundColor: "#ffffff", color: "#046b9f" }}>
                      {isEn ? "Who supports you" : "Quién te acompaña"}
                    </span>
                    <h2 className="text-2xl md:text-[2rem] font-bold leading-tight" style={{ color: "#023047" }}>
                      {isEn ? "Experience you can trust" : "Experiencia en la que puedes confiar"}
                    </h2>
                  </div>
                  <p className="text-gray-600 text-[15px] leading-relaxed text-center max-w-2xl mx-auto mb-8">
                    {isEn ? p.bioEn : p.bio}
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8">
                    {stats.map((s, i) => (
                      <div key={i} className="bg-white rounded-2xl shadow-sm px-4 py-5 text-center border-t-2 transition-all hover:shadow-md hover:-translate-y-0.5" style={{ borderTopColor: "#046b9f" }}>
                        <s.Icon className="mx-auto mb-2" size={22} style={{ color: "#046b9f" }} strokeWidth={1.75} />
                        <div className="font-bold text-base leading-tight" style={{ color: "#023047" }}>{s.n}</div>
                        <div className="text-[11px] text-gray-500 mt-1 leading-snug">{s.l}</div>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap justify-center gap-2.5 mb-6">
                    {especialidades.map((e, i) => (
                      <span key={i} className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-white shadow-sm" style={{ color: "#046b9f", border: "1px solid #cfe8f7" }}>{e}</span>
                    ))}
                  </div>
                  <details className="group bg-white rounded-2xl shadow-sm overflow-hidden">
                    <summary className="flex items-center justify-between gap-4 px-6 py-4 cursor-pointer select-none font-semibold text-sm list-none" style={{ color: "#023047" }}>
                      {isEn ? "View full education & certifications" : "Ver formación y certificaciones completas"}
                      <span className="grid place-items-center shrink-0 w-7 h-7 rounded-full text-lg leading-none transition-transform duration-200 group-open:rotate-45" style={{ backgroundColor: "#e0f2fe", color: "#046b9f" }} aria-hidden>+</span>
                    </summary>
                    <div className="px-6 pb-6 border-t border-slate-100 pt-5">
                      <h3 className="font-semibold text-sm mb-3" style={{ color: "#046b9f" }}>{isEn ? "Education" : "Formación académica"}</h3>
                      <ul className="space-y-2 mb-6">
                        {formacion.map((f, i) => (<li key={i} className="text-[13px] text-gray-700 flex gap-2"><span style={{ color: "#046b9f" }}>•</span>{f}</li>))}
                      </ul>
                      <h3 className="font-semibold text-sm mb-3" style={{ color: "#046b9f" }}>{isEn ? "Certifications" : "Certificaciones"}</h3>
                      <ul className="grid sm:grid-cols-2 gap-x-5 gap-y-2 mb-6">
                        {certificaciones.map((c, i) => (<li key={i} className="text-[13px] text-gray-700 flex gap-2"><span style={{ color: "#046b9f" }}>•</span>{c}</li>))}
                      </ul>
                      <h3 className="font-semibold text-sm mb-3" style={{ color: "#046b9f" }}>{isEn ? "Experience" : "Trayectoria"}</h3>
                      <ul className="space-y-2">
                        {experiencia.map((x, i) => (<li key={i} className="text-[13px] text-gray-700 flex gap-2"><span style={{ color: "#046b9f" }}>•</span>{x}</li>))}
                      </ul>
                    </div>
                  </details>
                </div>
              </section>
            </>
          );
        })()}

        {/* ── GALLERY ───────────────────────────────────────────── */}
        {DOCTOR_GALLERY[slug] && (
          <section className="py-16 px-4" style={{ backgroundColor: "#e8f4fb" }}>
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-10">
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-widest mb-3" style={{ backgroundColor: "#046b9f15", color: "#046b9f" }}>
                  {isEn ? "Gallery" : "Galería"}
                </span>
                <h2 className="text-2xl font-bold mb-2" style={{ color: "#023047" }}>
                  {isEn ? "Our Practice" : "Nuestro Consultorio"}
                </h2>
                <p className="text-gray-500 text-sm max-w-md mx-auto">
                  {isEn
                    ? "A warm and professional environment for you and your family"
                    : "Un ambiente cálido y profesional para ti y tu familia"}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {DOCTOR_GALLERY[slug].map((img, i) => (
                  <div
                    key={i}
                    className={`relative overflow-hidden rounded-2xl shadow-lg group ${img.span ?? ""}`}
                    style={{ aspectRatio: img.span ? "16/9" : "3/4" }}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes={img.span ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── LOCATION ──────────────────────────────────────────── */}
        <section className="py-10 px-4 pb-16">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="text-3xl">📍</div>
              <div className="flex-1">
                <p className="font-semibold text-sm mb-0.5" style={{ color: "#023047" }}>
                  {isEn ? "Location" : "Ubicación"}
                </p>
                <p className="text-gray-500 text-sm">{SITE.address}</p>
              </div>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(SITE.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-xs font-semibold px-4 py-2 rounded-lg transition-all hover:opacity-80"
                style={{ backgroundColor: "#e0f2fe", color: "#023047" }}
              >
                {isEn ? "View on Maps" : "Ver en Maps"}
              </a>
            </div>
          </div>
        </section>

        {/* ── CTA BOTTOM ────────────────────────────────────────── */}
        <section className="py-16 px-4" style={{ backgroundColor: "#023047" }}>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-white mb-3">
              {isEn
                ? `Book an appointment with ${doctor.name}`
                : `Agenda una cita con ${doctor.name}`}
            </h2>
            <p className="text-white/60 text-sm mb-8">
              {isEn
                ? "We are located in the heart of Versalles, Puerto Vallarta's top medical district."
                : "Estamos en el corazón de Versalles, la zona médica más importante de Puerto Vallarta."}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold transition-all hover:scale-105 hover:shadow-xl"
                style={{ backgroundColor: "#25D366", color: "#fff" }}
              >
                💬 WhatsApp
              </a>
              <a
                href={`tel:${phoneClean}`}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold border transition-all hover:bg-white/10"
                style={{ borderColor: "rgba(255,255,255,0.3)", color: "#fff" }}
              >
                📞 {doctor.phone}
              </a>
            </div>

            <div className="mt-10">
              <Link
                href={`/${lang}#medicos`}
                className="text-white/40 hover:text-white/70 text-sm transition-colors"
              >
                ← {isEn ? "Back to all doctors" : "Ver todos los médicos"}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
