import Image from "next/image";
import { LessonHeader } from "../components/LessonHeader";
import { ContactCard } from "./ContactCard";

// Телефон иконкасы (сырттан китепкана орнотпой эле SVG катары жазылды)
function PhoneIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

// Почта иконкасы
function MailIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

// Байланыш маалыматтарынын тизмеси (жаңы байланыш кошуу үчүн ушул массивге кошсо жетиштүү)
const contacts = [
  {
    id: "phone",
    label: "Телефон",
    text: "0 557 123 456",
    icon: <PhoneIcon />,
  },
  {
    id: "email",
    label: "Электрондук почта",
    text: "admin@appitcompany.com",
    icon: <MailIcon />,
  },
];

// Server Component — Flutter'деги VisitCardScreen (StatelessWidget) аналогу
export default function VisitCardPage() {
  return (
    // Негизги фон: Flutter'деги #056c5c жашыл түсүнүн веб-градиенти
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-[#067c6a] via-[#056c5c] to-[#03473c] text-white">
      {/* Жалпы сабак шапкасы */}
      <LessonHeader
        breadcrumbs={[{ label: "3-сабак: Visit Card" }]}
        badgeText="Тапшырма 4"
        badgeTone="teal"
      />

      {/* Негизги бөлүк */}
      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-12">
        {/* Декоративдик фон жарыктары */}
        <div className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-teal-300/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-emerald-400/15 blur-3xl" />

        {/* Визиттик карточка блогу */}
        <section className="relative flex w-full max-w-xl flex-col items-center rounded-3xl border border-white/15 bg-white/10 px-6 py-10 text-center shadow-2xl shadow-teal-950/30 backdrop-blur-md sm:px-10 sm:py-12">
          {/* Тегерек сүрөт (Flutter'деги CircleAvatar аналогу) */}
          <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-white/90 bg-white shadow-xl shadow-teal-950/25">
            <Image
              src="/visit_card/images/logo.png"
              alt="Turat Alybaev"
              width={144}
              height={144}
              priority
              className="h-full w-full object-cover"
            />
          </div>

          {/* Аты-жөнү (globals.css'теги Pacifico шрифти) */}
          <h1 className="font-pacifico mt-6 text-4xl font-bold text-white sm:text-5xl">
            Turat Alybaev
          </h1>

          {/* Кесиби */}
          <p className="mt-2 text-lg font-medium uppercase tracking-[0.2em] text-teal-100 sm:text-xl">
            Flutter Developer
          </p>

          {/* Аты менен контакттарды бөлүүчү ак сызык */}
          <div className="mt-4 mb-8 h-[1.5px] w-56 rounded-full bg-white/60" />

          {/* Байланыш карточкалары (массивди .map() менен айлантып чыгарабыз) */}
          <div className="flex w-full flex-col gap-4">
            {contacts.map((contact) => (
              <ContactCard
                key={contact.id}
                icon={contact.icon}
                label={contact.label}
                text={contact.text}
              />
            ))}
          </div>


        </section>
      </main>
    </div>
  );
}
