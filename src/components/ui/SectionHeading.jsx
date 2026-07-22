export default function SectionHeading({ eyebrow, title, subtitle, light = false, center = true }) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      {eyebrow && (
        <span className="text-brandred font-bold uppercase tracking-widest text-xs">
          {eyebrow}
        </span>
      )}
      <h2 className={`font-extrabold text-2xl md:text-3xl mt-1 ${light ? "text-white" : "text-navy"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-2 max-w-2xl ${center ? "mx-auto" : ""} ${light ? "text-gray-300" : "text-slate"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
