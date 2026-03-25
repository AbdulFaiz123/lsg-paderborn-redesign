type Props = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
};

export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = 'left',
  theme = 'light',
}: Props) {
  const alignment = align === 'center' ? 'text-center' : 'text-left';

  const eyebrowColor =
    theme === 'dark' ? 'text-slate-400' : 'text-slate-500';

  const titleColor =
    theme === 'dark' ? 'text-white' : 'text-slate-900';

  const textColor =
    theme === 'dark' ? 'text-slate-300' : 'text-slate-600';

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow ? (
        <p
          className={`mb-3 text-sm font-semibold uppercase tracking-[0.18em] ${eyebrowColor}`}
        >
          {eyebrow}
        </p>
      ) : null}

      <h2 className={`text-3xl font-semibold tracking-tight md:text-4xl ${titleColor}`}>
        {title}
      </h2>

      {text ? (
        <p className={`mt-4 text-base leading-7 md:text-lg ${textColor}`}>
          {text}
        </p>
      ) : null}
    </div>
  );
}