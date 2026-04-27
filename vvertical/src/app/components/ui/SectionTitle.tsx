export default function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-britti text-white text-3xl md:text-4xl text-center mb-8">
      {children}
    </h2>
  );
}