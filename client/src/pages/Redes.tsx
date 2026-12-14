import { FollowUs } from "@/components/FollowUs";
import { OriginalSiteNavigation } from "@/components/OriginalSiteNavigation";
import { PageHero } from "@/components/PageHero";
import { ShareBlock } from "@/components/Share";
import { SiteFooter } from "@/components/SiteFooter";
import { useT } from "@/lib/i18n";

/* /redes — single address for QR codes, e-mail signatures and network bios: every official profile in one place. */
const copy = {
  es: { eyebrow: "Nuestras redes", title: "Inicia, en todas", accent: "tus redes.", intro: "Elige las redes que usas y síguenos en cada una con un toque. Compartir nuestras publicaciones ayuda a que la información llegue a más personas.", alt: "Personas reunidas en comunidad" },
  en: { eyebrow: "Our networks", title: "Inicia, on all", accent: "your networks.", intro: "Pick the networks you use and follow us on each with one tap. Sharing our posts helps the information reach more people.", alt: "People gathered as a community" },
  ru: { eyebrow: "Наши соцсети", title: "Inicia — во всех", accent: "ваших сетях.", intro: "Выберите сети, которыми пользуетесь, и подпишитесь на нас в каждой одним нажатием. Делясь нашими публикациями, вы помогаете информации дойти до большего числа людей.", alt: "Люди вместе" },
  uk: { eyebrow: "Наші соцмережі", title: "Inicia — в усіх", accent: "ваших мережах.", intro: "Оберіть мережі, якими користуєтеся, і підпишіться на нас у кожній одним натисканням. Поширюючи наші публікації, ви допомагаєте інформації дійти до більшої кількості людей.", alt: "Люди разом" },
  ast: { eyebrow: "Les nueses redes", title: "Inicia, en toles", accent: "tos redes.", intro: "Escueyi les redes qu'uses y síguinos en cada una con un toque. Compartir les nueses publicaciones ayuda a que la información llegue a más persones.", alt: "Persones axuntaes en comunidá" },
};

export default function Redes() {
  const t = useT(copy);
  return <main className="min-h-screen bg-[#060A12] text-[#EEE7D7]"><OriginalSiteNavigation dark />
    <PageHero photo="community" alt={t.alt} eyebrow={t.eyebrow} title={t.title} accent={t.accent} intro={t.intro} />
    <div className="relative z-10 mx-auto -mt-10 max-w-5xl space-y-8 px-5 pb-20">
      <FollowUs source="redes" />
      <ShareBlock tag="redes" />
    </div>
    <SiteFooter />
  </main>;
}
