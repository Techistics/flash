export default function SectionTitle({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <div className="text-center">
      <p className="text-[10px] font-semibold uppercase tracking-wide text-brand lg:text-xs">
        {label}
      </p>
      <h2 className="mt-1 text-3xl font-semibold lg:text-[44px] lg:leading-tight">{title}</h2>
    </div>
  );
}
