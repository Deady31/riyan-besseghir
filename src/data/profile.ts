import { useLang, type Lang } from '../i18n/LangProvider'

const BASE = {
  name: 'Riyan Besseghir',
  role: 'AI Product Manager',
  location: 'Toulouse · Paris · Remote',
  email: 'riyan.besseghir@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/riyan-besseghir-8514a425b/',
    github: 'https://github.com/Deady31',
    cv: '/media/cv-riyan-besseghir.pdf',
  },
}

const HACKATHON_PHOTO = '/media/hauts-faits/hackathon-bpce-ia4impact-scene.webp'

const CONTENT = {
  fr: {
    profile: { ...BASE, availability: 'Ouvert aux opportunités · CDI ou freelance' },
    impact: {
      company: 'Shippingbo',
      context: 'SaaS B2B de logistique e-commerce (OMS, WMS, TMS)',
      role: 'Product Manager / Product Owner, jusqu’à 3 équipes produit en parallèle',
      stats: [
        { value: 56, prefix: '−', suffix: ' %', label: 'de tickets support N1', note: 'en production, grâce à l’assistant IA' },
        { value: 4, label: 'fonctionnalités IA', note: 'livrées de bout en bout' },
        { value: 3, label: 'équipes produit', note: 'pilotées en parallèle' },
        { value: 10, label: 'mois', note: 'de stage puis CDD' },
      ],
      features: [
        { name: 'Naia, l’assistante IA', text: 'Assistante conversationnelle sur l’API Claude, connectée en temps réel aux données du compte : stocks, commandes, retours en langage naturel. Seul PM de la discovery au lancement, 4 grands comptes interviewés : −56 % de tickets support N1 en production.' },
        { name: 'Analyses IA', text: 'Des audits lisibles, sans montage Excel : ventes, produits, retours et transports analysés automatiquement pour faire ressortir anomalies, dérives et priorités.' },
        { name: 'Classes de ventes', text: 'Segmentation ABCD automatique des références selon leur rotation réelle : produits stratégiques, dormants et SKU à surveiller.' },
        { name: 'Commandes identiques', text: 'Détection automatique des doublons pour fiabiliser les opérations.' },
      ],
      product: {
        name: 'Shippingbo Intelligence',
        tagline: 'La couche IA de Shippingbo : moins chercher, mieux comprendre, agir plus vite.',
        facts: [
          ['Rôle', 'Product Manager lead, de la discovery à la roadmap'],
          ['Équipe', '1 designer, 1 dev front, 2 devs back'],
          ['Période', 'Juil. 2025 → avr. 2026'],
        ],
        link: 'https://www.shippingbo.com/solutions/shippingbo-intelligence/',
        linkLabel: 'Voir la page officielle',
        credit: 'Visuel © Shippingbo',
        alt: 'Interface de Shippingbo Intelligence : analyse des commandes générée par IA, avec Naia, la mascotte abeille',
      },
      roadmap: {
        title: 'Roadmap que j’ai conçue, livrée depuis',
        badge: 'Livré en sept. 2026',
        items: [
          { name: 'Import intelligent de documents', text: 'Naia lit PDF et images pour créer commandes et attendus de réception, sans ressaisie.' },
          { name: 'Compétences réutilisables', text: 'Des instructions enregistrées, relancées et partagées avec l’équipe.' },
          { name: 'NAIA Action', text: 'Naia agit dans Shippingbo : créer un attendu de réception, ajouter ou modifier un produit.' },
        ],
      },
      extra: 'Intégration de l’API TikTok Shop dans le cadre du partenariat officiel 3P : flows multi-marchés, mapping du catalogue, commandes B2C.',
    },
    feats: {
      hackathons: [
        {
          id: 'bpce',
          tag: 'Hackathon #1',
          title: 'Défi BPCE : un assistant bancaire accessible',
          event: 'Hackathon AI for Impact · La Mêlée Numérique · défi BPCE Solutions informatiques',
          date: 'Octobre 2026',
          duration: '30 heures',
          chips: ['30 heures', 'Équipe de 5', 'Défi BPCE', 'PM + pitch', 'Prototype avec Claude Code'],
          brief: 'Un assistant conversationnel de confiance pour guider clients et prospects vers la bonne réponse, la bonne action et le bon relais humain.',
          role: 'PM et pitcher d’une équipe de 5',
          delivered: [
            'Défini le MVP d’un chatbot IA bancaire : simulations de crédit dans le chat, aucune action risquée, accessibilité très paramétrable',
            'Prototypé le MVP avec Claude Code',
            'Conçu le parcours et la démo, puis pitché devant le jury',
          ],
          outcome: 'Pas de podium, mais une expérience inoubliable : 30 heures pour passer d’un besoin à un produit qui tourne.',
          photo: HACKATHON_PHOTO,
          photoAlt: 'Riyan présente le prototype sur scène au Défi IA4IMPACT de BPCE',
          wide: false,
          note: 'Prototype étudiant non officiel : site et appli reproduits pour la démo, données et clients fictifs, aucune action bancaire réelle.',
          link: undefined as { href: string; label: string } | undefined,
          code: undefined as { href: string; label: string } | undefined,
          shots: [
            { src: '/media/hauts-faits/bpce-assistant-ouvert.webp', alt: 'L’assistant IA ouvert sur la page « Ouvrir un compte » du site, avec ses parcours guidés', caption: 'Sur le site : l’assistant propose des parcours guidés' },
            { src: '/media/hauts-faits/bpce-assistant-accessibilite.webp', alt: 'Le panneau d’accessibilité de l’assistant : taille du texte, couleurs, police, langage simplifié', caption: 'Accessibilité : texte, couleurs, police, langage simplifié' },
            { src: '/media/hauts-faits/bpce-assistant-mobile.webp', alt: 'L’assistant dans l’application mobile, sur l’écran « Tous mes comptes » d’un client fictif', caption: 'Dans l’appli mobile : le client est déjà connecté' },
          ],
        },
        {
          id: 'veillance',
          tag: 'Hackathon #2',
          title: 'Veillance : prévenir les chutes, sans caméra',
          event: 'Hackathon IA en Santé · La Mêlée × Toulouse Santé Numérique · Clinique Pasteur, Toulouse',
          date: '3-4 décembre 2026',
          duration: '2 jours',
          chips: ['3-4 décembre', 'Équipe de 6', 'Santé · chutes', 'PM + front + site + 3D', 'Prototype, pas un dispositif médical'],
          brief: 'Mieux communiquer autour du risque de chute, à l’hôpital comme en hospitalisation à domicile. En France, plus de 400 000 chutes graves entraînent une hospitalisation chaque année.',
          role: 'PM d’une équipe de 6 (PM, PO, dev, ingénieur IA, 2 data scientists)',
          delivered: [
            'Priorisé les fonctionnalités de Veillance : un boîtier mural à radar, sans caméra, et son stylet magnétique',
            'Conçu l’interface de l’application et réalisé tout le site de lancement',
            'Conçu le produit (visuel) et modélisé le boîtier en 3D pour l’impression 3D',
            'Présenté en pitch de 7 minutes, avec site de lancement et démo en direct',
          ],
          outcome: 'Pas de prix, mais le prix coup de cœur, le second prix, s’est joué entre notre équipe et l’équipe gagnante. 60 participants, pas de classement.',
          photo: '/media/hauts-faits/veillance-equipe.webp',
          photoAlt: 'Les équipes et les organisateurs du Hackathon IA en Santé réunis devant l’écran de présentation, à la Clinique Pasteur',
          wide: true,
          note: 'Preuve de concept réalisée en hackathon : Veillance est un produit fictif, pas un dispositif médical. Il ne pose aucun diagnostic et n’a pas été validé cliniquement.',
          link: { href: 'https://deady31.github.io/Pr-sentation-Veillance/', label: 'Voir le site Veillance' } as { href: string; label: string } | undefined,
          code: { href: 'https://github.com/Deady31/Pr-sentation-Veillance', label: 'Voir le code sur GitHub' } as { href: string; label: string } | undefined,
          shots: [
            { src: '/media/hauts-faits/veillance-chambre.webp', alt: 'Rendu du boîtier mural Veillance fixé dans une chambre d’hôpital, avec son stylet magnétique marqué du numéro de chambre', caption: 'En chambre : boîtier encastré, stylet chargé par contact magnétique' },
            { src: '/media/hauts-faits/veillance-site.webp', alt: 'Page d’accueil du site de lancement de Veillance : le boîtier mural sur fond noir', caption: 'Le site de lancement, réalisé en entier' },
            { src: '/media/hauts-faits/veillance-anatomie.webp', alt: 'Vue éclatée du boîtier Veillance : coque, écran, radar, carte de calcul, haut-parleurs, micro et plaque murale, sans caméra', caption: 'Anatomie : chaque pièce a une raison d’être, aucune caméra' },
          ],
        },
      ],
      teasers: [
        { title: 'Intervenant IA', hint: 'À venir', file: 'Dossier 01' },
        { title: 'Organisateur de hackathon IA', hint: 'À venir', file: 'Dossier 02' },
      ],
    },
  },
  en: {
    profile: { ...BASE, availability: 'Open to opportunities · Full-time or freelance' },
    impact: {
      company: 'Shippingbo',
      context: 'a B2B e-commerce logistics SaaS (OMS, WMS, TMS)',
      role: 'Product Manager / Product Owner, leading up to 3 feature teams in parallel',
      stats: [
        { value: 56, prefix: '−', suffix: '%', label: 'level-1 support tickets', note: 'in production, thanks to the AI assistant' },
        { value: 4, label: 'AI features', note: 'shipped end to end' },
        { value: 3, label: 'feature teams', note: 'led in parallel' },
        { value: 10, label: 'months', note: 'internship, then fixed-term contract' },
      ],
      features: [
        { name: 'Naia, the AI assistant', text: 'A conversational assistant on the Claude API, connected in real time to account data: stock, orders and returns in plain language. Sole PM from discovery to launch, 4 key accounts interviewed: −56% level-1 support tickets in production.' },
        { name: 'AI Analyses', text: 'Readable audits without spreadsheet work: sales, products, returns and shipping analysed automatically to surface anomalies, deviations and priorities.' },
        { name: 'Sales Classes', text: 'Automatic ABCD segmentation of SKUs by real turnover: strategic products, dormant items and SKUs to watch.' },
        { name: 'Duplicate orders', text: 'Automatic duplicate detection to make operations more reliable.' },
      ],
      product: {
        name: 'Shippingbo Intelligence',
        tagline: 'Shippingbo’s AI layer: search less, understand better, act faster.',
        facts: [
          ['Role', 'Lead Product Manager, from discovery to roadmap'],
          ['Team', '1 designer, 1 front-end dev, 2 back-end devs'],
          ['Period', 'Jul 2025 → Apr 2026'],
        ],
        link: 'https://www.shippingbo.com/solutions/shippingbo-intelligence/',
        linkLabel: 'See the official page',
        credit: 'Visual © Shippingbo',
        alt: 'Shippingbo Intelligence interface: AI-generated order analysis, with Naia, the bee mascot',
      },
      roadmap: {
        title: 'Roadmap I designed, shipped since',
        badge: 'Shipped Sept 2026',
        items: [
          { name: 'Smart document import', text: 'Naia reads PDFs and images to create orders and inbound receipts, with no re-keying.' },
          { name: 'Reusable skills', text: 'Saved instructions you can rerun and share with the team.' },
          { name: 'NAIA Action', text: 'Naia acts inside Shippingbo: create an inbound receipt, add or edit a product.' },
        ],
      },
      extra: 'TikTok Shop API integration under the official 3P partnership: multi-market flows, catalogue mapping, B2C orders.',
    },
    feats: {
      hackathons: [
        {
          id: 'bpce',
          tag: 'Hackathon #1',
          title: 'BPCE challenge: an accessible banking assistant',
          event: 'AI for Impact hackathon · La Mêlée Numérique · BPCE Solutions informatiques challenge',
          date: 'October 2026',
          duration: '30 hours',
          chips: ['30 hours', 'Team of 5', 'BPCE challenge', 'PM + pitch', 'Prototyped with Claude Code'],
          brief: 'A trustworthy conversational assistant that guides customers and prospects to the right answer, the right action and the right human contact.',
          role: 'PM and pitcher in a team of 5',
          delivered: [
            'Defined the MVP of a banking AI chatbot: loan simulations in the chat, no risky actions, highly configurable accessibility',
            'Prototyped the MVP with Claude Code',
            'Designed the journey and the demo, then pitched to the jury',
          ],
          outcome: 'No podium, but an unforgettable experience: 30 hours to go from a need to a product that runs.',
          photo: HACKATHON_PHOTO,
          photoAlt: 'Riyan presenting the prototype on stage at BPCE’s IA4IMPACT challenge',
          wide: false,
          note: 'Unofficial student prototype: site and app recreated for the demo, fictional data and customers, no real banking action.',
          link: undefined as { href: string; label: string } | undefined,
          code: undefined as { href: string; label: string } | undefined,
          shots: [
            { src: '/media/hauts-faits/bpce-assistant-ouvert.webp', alt: 'The AI assistant open on the “Open an account” page of the site, with its guided flows', caption: 'On the site: the assistant offers guided flows' },
            { src: '/media/hauts-faits/bpce-assistant-accessibilite.webp', alt: 'The assistant’s accessibility panel: text size, colours, font, simplified language', caption: 'Accessibility: text, colours, font, simplified language' },
            { src: '/media/hauts-faits/bpce-assistant-mobile.webp', alt: 'The assistant inside the mobile app, on the “All my accounts” screen of a fictional customer', caption: 'In the mobile app: the customer is already signed in' },
          ],
        },
        {
          id: 'veillance',
          tag: 'Hackathon #2',
          title: 'Veillance: preventing falls, without a camera',
          event: 'AI in Health hackathon · La Mêlée × Toulouse Santé Numérique · Clinique Pasteur, Toulouse',
          date: '3-4 December 2026',
          duration: '2 days',
          chips: ['3-4 December', 'Team of 6', 'Health · falls', 'PM + front end + site + 3D', 'Prototype, not a medical device'],
          brief: 'Communicate better about fall risk, in hospital and in home care. In France, more than 400,000 serious falls lead to a hospital stay every year.',
          role: 'PM of a team of 6 (PM, PO, dev, AI engineer, 2 data scientists)',
          delivered: [
            'Prioritised the features of Veillance: a camera-free, radar-based wall unit with a magnetic stylus',
            'Designed the app interface and built the whole launch website',
            'Designed the product (visual) and modelled the unit in 3D for 3D printing',
            'Presented in a 7-minute pitch, with a launch website and a live demo',
          ],
          outcome: 'No prize, but the “coup de cœur” (favourite) prize, the second prize, came down to a choice between our team and the winning team. 60 participants, no ranking.',
          photo: '/media/hauts-faits/veillance-equipe.webp',
          photoAlt: 'Teams and organisers of the AI in Health hackathon gathered in front of the presentation screen at Clinique Pasteur',
          wide: true,
          note: 'Proof of concept built at a hackathon: Veillance is a fictional product, not a medical device. It makes no diagnosis and has not been clinically validated.',
          link: { href: 'https://deady31.github.io/Pr-sentation-Veillance/', label: 'Visit the Veillance site' } as { href: string; label: string } | undefined,
          code: { href: 'https://github.com/Deady31/Pr-sentation-Veillance', label: 'See the code on GitHub' } as { href: string; label: string } | undefined,
          shots: [
            { src: '/media/hauts-faits/veillance-chambre.webp', alt: 'Render of the Veillance wall unit mounted in a hospital room, with its magnetic stylus showing the room number', caption: 'In the room: flush-mounted unit, stylus charged by magnetic contact' },
            { src: '/media/hauts-faits/veillance-site.webp', alt: 'Home page of the Veillance launch website: the wall unit on a black background', caption: 'The launch website, built end to end' },
            { src: '/media/hauts-faits/veillance-anatomie.webp', alt: 'Exploded view of the Veillance unit: shell, screen, radar, compute board, speakers, microphone and wall plate, no camera', caption: 'Anatomy: every part has a reason to exist, no camera' },
          ],
        },
      ],
      teasers: [
        { title: 'AI speaker', hint: 'Coming soon', file: 'File 01' },
        { title: 'AI hackathon organiser', hint: 'Coming soon', file: 'File 02' },
      ],
    },
  },
} satisfies Record<Lang, unknown>

export const PROFILE = CONTENT.fr.profile

export const useContent = () => CONTENT[useLang().lang]
