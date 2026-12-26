function Panel({ title, className = '', children }) {
  return (
    <section className={`min-w-0 rounded-panel bg-surface p-4 sm:p-6 ${className}`}>
      <h2 className="mb-3 text-lg font-semibold leading-tight">{title}</h2>
      {children}
    </section>
  )
}

export default Panel
