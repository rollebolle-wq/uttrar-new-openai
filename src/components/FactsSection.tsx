import OtterFactCard from "./OtterFactCard";
import otterPlayful from "@/assets/otter-playful.jpg";
import otterHoldingHands from "@/assets/otter-holding-hands.jpg";
import otterSmart from "@/assets/otter-smart.jpg";
import otterSwimming from "@/assets/otter-swimming.jpg";
import otterSocial from "@/assets/otter-social.jpg";
import otterDiving from "@/assets/otter-diving.jpg";

const facts = [
  {
    image: otterPlayful,
    title: "Lekfulla uttrar",
    description: "Uttrar älskar att leka och glida nerför leriga backar – det är både träning och ren glädje.",
  },
  {
    image: otterHoldingHands,
    title: "Sjöuttrar",
    description: "Sjöuttrar håller varandra i händerna när de sover för att inte driva isär.",
  },
  {
    image: otterSmart,
    title: "Smarta jägare",
    description: "De använder verktyg som stenar för att krossa snäckskal – ett av få djur som gör det.",
  },
  {
    image: otterSwimming,
    title: "Smidiga simmare",
    description: "Deras strömlinjeformade kroppar gör dem till fantastiska simmare som kan nå 12 km/h.",
  },
  {
    image: otterSocial,
    title: "Sociala djur",
    description: "Uttrar lever ofta i familjegrupper och kommunicerar flitigt med varandra.",
  },
  {
    image: otterDiving,
    title: "Vattnets akrobater",
    description: "De kan hålla andan i upp till åtta minuter under vattnet.",
  },
];

const FactsSection = () => {
  return (
    <section className="bg-background px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-center text-3xl font-bold text-foreground md:text-4xl">
          Visste du att...
        </h2>
        <p className="mx-auto mb-14 max-w-xl text-center text-muted-foreground">
          Uttrar är bland naturens mest fascinerande varelser. Här är några spännande fakta.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((fact, i) => (
            <OtterFactCard key={fact.title} {...fact} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FactsSection;
