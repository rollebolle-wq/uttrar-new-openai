import heroImage from "@/assets/hero-otter.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-[85vh] min-h-[500px] overflow-hidden">
      <img
        src={heroImage}
        alt="En utter som simmar i kristallklart vatten"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <h1 className="mb-4 text-5xl font-bold tracking-tight text-primary-foreground md:text-7xl lg:text-8xl">
          Uttrarnas värld
        </h1>
        <p className="max-w-2xl text-lg font-light text-primary-foreground/90 md:text-xl">
          Upptäck de mest fascinerande och lekfulla djuren i våra vattendrag
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
