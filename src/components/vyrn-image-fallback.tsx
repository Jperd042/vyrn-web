type VyrnImageFallbackProps = {
  label?: string;
};

export function VyrnImageFallback({ label = "Image coming soon" }: VyrnImageFallbackProps) {
  return (
    <div className="grid h-full min-h-64 place-items-center bg-smoke p-6 text-center">
      <div>
        <p className="metal-text text-5xl font-black uppercase">VYRN</p>
        <p className="mt-4 text-xs font-black uppercase text-ash">{label}</p>
      </div>
    </div>
  );
}
