interface SectionHeaderProps {
  label: string
  title: string
}

export function SectionHeader({ label, title }: SectionHeaderProps) {
  return (
    <header className="section-header">
      <p className="resume-section-label">{label}</p>
      <h2 className="resume-section-title">{title}</h2>
    </header>
  )
}
