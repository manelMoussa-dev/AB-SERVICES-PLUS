export default function PageHero({ title, accent, text }) {
  return (
    <section className="bg-[#0d0d0d] bg-[radial-gradient(circle_at_50%_0,rgba(255,193,7,.3),transparent_60%)] py-16 text-center text-white">
      <div className="container-x">
        <h1 className="text-4xl font-extrabold md:text-5xl">{title} <span className="text-brand">{accent}</span></h1>
        {text && <p className="mx-auto mt-3 max-w-2xl text-neutral-300">{text}</p>}
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, text, center }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : ""}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="title">{title}</h2>
      <span className={`bar ${center ? "mx-auto" : ""}`} />
      {text && <p className="mt-4 text-neutral-600">{text}</p>}
    </div>
  );
}
