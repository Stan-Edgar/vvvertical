import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-4 pt-4 pb-20">
      
      {/* Logo */}
      <div className="mb-30">
        <img
          src="/Logo.svg"
          alt="Vvvertical Logo"
          className="h-6 w-auto"
        />
      </div>

      {/* Headline */}
      <h1
        className="text-white text-[3.375rem]  md:text-5xl leading-tight"
        style={{ fontFamily: "var(--font-britti)" }}
      >
        Web Design For Early-Stage<br />Software Startups
      </h1>

      {/* Subheadline */}
      <p
        className="text-[var(--color-gray-light)] text-[1rem] md:text-base  leading-relaxed mb-2"
        style={{ fontFamily: "var(--font-inter)" }}
      >
        We create experiences that people remember,<br />
        talk about, and pay for.
      </p>

      {/* CTA */}
      <Button label="Book Discovery Call" />

    </section>
  );
}