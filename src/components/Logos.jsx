import logoOne from '../assets/logoOne.png'
import logoTwo from '../assets/logoTwo.png'
import logoThree from '../assets/logoThree.png'
import logoFour from '../assets/logoFour.png'
import logoFive from '../assets/logoFive.png'
import Container from './Container'

const Logos = () => {
  const logos = [
    { image: logoOne, name: 'Chanel', url: 'https://www.chanel.com/' },
    { image: logoTwo, name: 'DENIM', url: 'https://www.levi.com/' },
    { image: logoThree, name: 'Prada', url: 'https://www.prada.com/' },
    { image: logoFour, name: 'Calvin Klein', url: 'https://www.calvinklein.com/' },
    { image: logoFive, name: 'Fasco', url: '/' },
  ]

  return (
    <section className="pb-10 lg:pb-16">
      <Container>
        <div className="grid grid-cols-2 items-center gap-8 py-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-12">
          {logos.map((logo) => (
            <a
              key={logo.name}
              href={logo.url}
              target={logo.url.startsWith('http') ? '_blank' : '_self'}
              rel={logo.url.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="mx-auto flex h-12 w-full max-w-36 items-center justify-center"
            >
              <img
                src={logo.image}
                alt={logo.name}
                className="h-full w-full object-contain"
              />
            </a>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Logos
