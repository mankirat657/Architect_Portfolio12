import ContactSection from '../components/Contact.jsx'
import useSeo from '../lib/useSeo.js'

export default function Contact() {
  useSeo({
    title: 'Contact',
    description:
      'Start a project with Anand Atelier — reach the studio by WhatsApp, call, email or the enquiry form. Studio based in Hauz Khas Village, New Delhi.',
    path: '/contact',
  })

  return (
    <div className="pt-16">
      <ContactSection />
    </div>
  )
}
