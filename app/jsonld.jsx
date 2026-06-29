export default function JsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Maria C. Lima',
    url: 'https://mariaclima.com',
    image: 'https://mariaclima.com/images/logo-mini.png',
    jobTitle: 'Full-Stack Web Developer',
    worksFor: {
      '@type': 'Organization',
      name: 'Maria C. Lima Studio',
    },
    sameAs: [
      'https://github.com/mclima',
    ],
    description: 'Full-Stack Web Developer with 15+ years of professional experience specializing in WordPress development, React applications, and modern web technologies.',
    knowsAbout: [
      'Web Development',
      'React',
      'Next.js',
      'WordPress',
      'JavaScript',
      'Python',
      'PHP',
      'Frontend Development',
      'Backend Development',
      'GSAP Animations',
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}
