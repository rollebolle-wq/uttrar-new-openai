interface OtterFactCardProps {
  image: string;
  title: string;
  description: string;
  delay: number;
}

const OtterFactCard = ({ image, title, description, delay }: OtterFactCardProps) => {
  return (
    <article
      className="group overflow-hidden rounded-lg bg-card shadow-md transition-shadow duration-300 hover:shadow-xl"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="aspect-square overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        <h3 className="mb-2 text-lg font-semibold text-card-foreground">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </article>
  );
};

export default OtterFactCard;
