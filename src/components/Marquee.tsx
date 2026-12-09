const words = [
  'React',
  'TypeScript',
  'Python',
  'FastAPI',
  'SQL',
  'Pandas',
  'PySpark',
  'Machine Learning',
  'HTML5',
  'CSS3',
  'Java',
  'Spring Boot',
  'Git',
  'WEKA',
  'PLN',
]

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...words, ...words].map((word, index) => (
          <span key={`${word}-${index}`}>
            {word}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}
