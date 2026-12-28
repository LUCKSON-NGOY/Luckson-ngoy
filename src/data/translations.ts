import lucksonPortrait from '../assets/luckson-portrait.avif';
import youtubeRevenusImg from '../assets/youtube-revenus.avif';
import poleRhImg from '../assets/images/pole_rh_office_1798439222229.avif';
import poleDigitalImg from '../assets/images/pole_digital_web_1798439223044.avif';
import poleIaImg from '../assets/images/pole_ia_workspace_1798439222799.avif';
import poleYoutubeImg from '../assets/images/pole_youtube_creator_1798439222782.avif';
import poleOutilsImg from '../assets/images/pole_outils_bureautique_1798439223912.avif';
import poleAtoutsImg from '../assets/images/pole_atouts_strategy_1798439223473.avif';
import type { Language } from '../hooks/useLanguage';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface SkillItem {
  name: string;
  description: string;
}

export interface SkillProof {
  label: string;
  imageUrl: string;
  imageAlt: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  items: SkillItem[];
  proof?: SkillProof;
}

export interface EducationItem {
  id: string;
  year: string;
  degree: string;
  institution: string;
  certificateUrl?: string;
}

export interface LanguageProficiencyItem {
  id: string;
  name: string;
  level: string;
  barWidth: string;
}

export interface ProjectItem {
  name: string;
  description: string;
  url: string;
}

export interface BlogPostItem {
  title: string;
  url: string;
  date?: string;
}

export interface LocalizedContent {
  nav: {
    mainAria: string;
    mobileAria: string;
    footerAria: string;
    homeAria: string;
    activeLabel: string;
    lightLabel: string;
    darkLabel: string;
    switchToLightAria: string;
    switchToDarkAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    switchLangAria: string;
    links: {
      about: string;
      services: string;
      skills: string;
      education: string;
      projects: string;
      blog: string;
      contact: string;
    };
  };
  identity: {
    name: string;
    portfolioLabel: string;
    roles: string[];
    tagline: string;
    ctaWork: string;
    ctaCv: string;
    ctaCvChecking: string;
    cvUrl: string;
    cvMissingNotice: string;
    cvErrorNotice: string;
    heroImage: string;
    heroImageAlt: string;
    overviewStrip: Array<{
      label: string;
      value: string;
      detail: string;
    }>;
    rotatorPrefix: string;
    rotatorWords: string[];
    mockupAiTitle: string;
    mockupAiPrompt: string;
    mockupAiReply: string;
    toolsMarquee: string[];
  };
  about: {
    title: string;
    text: string;
    pillars: Array<{
      index: string;
      title: string;
      text: string;
    }>;
  };
  services: {
    title: string;
    subtitle: string;
    items: ServiceItem[];
    ctaCard: {
      kicker: string;
      title: string;
      text: string;
      button: string;
    };
  };
  skills: {
    title: string;
    subtitle: string;
    expandButton: string;
    expandAriaPrefix: string;
    closeLightboxAria: string;
    groups: SkillGroup[];
  };
  education: {
    title: string;
    verifyCertificateLabel: string;
    items: EducationItem[];
  };
  languages: {
    title: string;
    items: LanguageProficiencyItem[];
  };
  blogPage: {
    kicker: string;
    title: string;
    text: string;
    backButton: string;
  };
  optional: {
    projectsTitle: string;
    blogTitle: string;
    projects: ProjectItem[];
    blog: BlogPostItem[];
  };
  contact: {
    title: string;
    subtitle: string;
    locationLabel: string;
    location: string;
    emailLabel: string;
    email: string;
    copyButton: string;
    copiedButton: string;
    copyAria: string;
    whatsappLabel: string;
    whatsappDisplay: string;
    whatsappUrl: string;
    formTitle: string;
    requiredNote: string;
    quickSubjectLabel: string;
    quickSubjects: string[];
    nameLabel: string;
    namePlaceholder: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    submittingButton: string;
    validationError: string;
    defaultSubject: string;
    successMessage: (name: string, email: string) => string;
    web3SuccessMessage: (name: string, email: string) => string;
    autoSendError: string;
    mailtoFallbackSubject: (name: string) => string;
    mailtoOpenedMessage: (email: string) => string;
    formspreeEndpoint: string;
    web3formsKey: string;
  };
  midBand: {
    kicker: string;
    title: string;
    text: string;
    button: string;
  };
  orangeCta: {
    kicker: string;
    title: string;
    text: string;
    primaryButton: string;
    whatsappButton: string;
  };
  footer: {
    backToTop: string;
  };
}

const SHARED_MEDIA = {
  portrait: lucksonPortrait,
  youtubeProof: youtubeRevenusImg,
  email: 'lucson.luckson@gmail.com',
  whatsappDisplay: '+243 977 235 239',
  whatsappUrl: 'https://wa.me/243977235239',
  location: 'Lubumbashi, RDC',
  cvUrl: './cv.pdf',
  formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
};

export const CONTENT: Record<Language, LocalizedContent> = {
  fr: {
    nav: {
      mainAria: 'Navigation principale',
      mobileAria: 'Navigation mobile',
      footerAria: 'Liens de pied de page',
      homeAria: "Luckson Ngoy — Retour à l'accueil",
      activeLabel: 'Actif',
      lightLabel: 'Clair',
      darkLabel: 'Sombre',
      switchToLightAria: 'Passer au thème clair',
      switchToDarkAria: 'Passer au thème sombre',
      openMenuAria: 'Ouvrir le menu',
      closeMenuAria: 'Fermer le menu',
      switchLangAria: 'Changer de langue (Français / Anglais)',
      links: {
        about: 'À propos',
        services: 'Services',
        skills: 'Compétences',
        education: 'Formation',
        projects: 'Projets',
        blog: 'Blog',
        contact: 'Contact',
      },
    },
    identity: {
      name: 'Luckson Ngoy',
      portfolioLabel: 'Portfolio professionnel',
      roles: [
        'Webmaster',
        'Développeur web',
        'Gestionnaire des ressources humaines',
        'YouTubeur professionnel',
        'Créateur de contenus',
        'Blogueur',
      ],
      tagline: 'Des solutions web et RH pour faire avancer vos projets',
      ctaWork: 'Travaillons ensemble',
      ctaCv: 'Télécharger mon CV',
      ctaCvChecking: 'Vérification...',
      cvUrl: SHARED_MEDIA.cvUrl,
      cvMissingNotice:
        "Le fichier cv.pdf n’est pas encore déposé sur le serveur. Contactez-moi ci-dessous pour le recevoir directement par e-mail ou WhatsApp.",
      cvErrorNotice:
        "Impossible d’accéder au fichier cv.pdf pour le moment. Contactez-moi ci-dessous pour le recevoir directement.",
      heroImage: SHARED_MEDIA.portrait,
      heroImageAlt: 'Portrait professionnel de Luckson Ngoy',
      overviewStrip: [
        {
          label: 'Formation',
          value: 'Licence en GRH',
          detail: 'ISC Lubumbashi · 2026',
        },
        {
          label: 'Domaines',
          value: 'Web & Ressources humaines',
          detail: 'WordPress · SaaS · SEO · IA',
        },
        {
          label: 'Langues',
          value: '4 langues',
          detail: 'Français · Swahili · Lingala · Anglais',
        },
        {
          label: 'Base',
          value: SHARED_MEDIA.location,
          detail: 'E-mail & WhatsApp directs',
        },
      ],
      rotatorPrefix: 'Solutions pour vos',
      rotatorWords: ['sites web.', 'projets RH.', 'contenus.', 'outils IA.', 'sites web.'],
      mockupAiTitle: 'Assistant IA',
      mockupAiPrompt: 'Structurer un projet ?',
      mockupAiReply: 'ChatGPT & Claude prêts.',
      toolsMarquee: [
        'WordPress',
        'SaaS',
        'SEO',
        'YouTube Studio',
        'Canva',
        'ChatGPT',
        'Claude',
        'Recrutement',
        'Contrats RH',
        'Excel',
        'Word',
        'PowerPoint',
      ],
    },
    about: {
      title: 'À propos',
      text: "Licencié en GRH (ISC Lubumbashi, 2026), j'associe les fondamentaux des ressources humaines aux compétences digitales : WordPress, SEO, community management, création de contenu et outils d'IA.",
      pillars: [
        {
          index: '01',
          title: 'Fondamentaux RH',
          text: 'Administration du personnel, suivi des dossiers, recrutement, intégration et gestion des talents.',
        },
        {
          index: '02',
          title: 'Compétences digitales et IA',
          text: 'WordPress, SaaS, SEO, community management, création de contenu et usage de ChatGPT et Claude.',
        },
      ],
    },
    services: {
      title: 'Services',
      subtitle: 'Accompagnement opérationnel pour entreprises, institutions et porteurs de projets.',
      items: [
        {
          id: 'wordpress',
          title: 'Sites WordPress',
          description: 'Création, personnalisation et administration de sites WordPress rapides et structurés.',
        },
        {
          id: 'saas',
          title: 'SaaS professionnels',
          description: "Conception et déploiement d'applications web et outils SaaS adaptés à vos activités.",
        },
        {
          id: 'cm-seo',
          title: 'Community management et SEO',
          description: 'Animation de vos communautés en ligne, veille digitale et optimisation du référencement.',
        },
        {
          id: 'content',
          title: 'Création de contenus',
          description: 'Production de contenus éditoriaux, visuels sur Canva et formats vidéo professionnels.',
        },
        {
          id: 'hr-support',
          title: 'Appui RH',
          description: 'Administration du personnel, recrutement, intégration, contrats et suivi des dossiers.',
        },
      ],
      ctaCard: {
        kicker: 'Collaboration',
        title: 'Un projet web ou un besoin RH ?',
        text: 'Échangeons directement sur vos objectifs et vos délais.',
        button: 'Me contacter',
      },
    },
    skills: {
      title: 'Compétences',
      subtitle: "Savoir-faire détaillé en ressources humaines, digital, outils d'IA, YouTube et bureautique.",
      expandButton: 'Agrandir',
      expandAriaPrefix: 'Agrandir',
      closeLightboxAria: "Fermer l'image",
      groups: [
        {
          id: 'rh',
          category: 'RH',
          description: 'Structuration de la fonction ressources humaines, du recrutement jusqu’au suivi administratif quotidien.',
          image: poleRhImg,
          imageAlt: 'Dossiers de ressources humaines organisés sur un bureau chaleureux',
          items: [
            {
              name: 'Administration du personnel',
              description: 'Gestion des mouvements du personnel, absences, congés et obligations administratives courantes.',
            },
            {
              name: 'Suivi des dossiers',
              description: 'Classement, mise à jour et archivage rigoureux des dossiers individuels des collaborateurs.',
            },
            {
              name: 'Rapports RH',
              description: 'Rédaction de synthèses et de bilans RH clairs pour appuyer la prise de décision.',
            },
            {
              name: 'Recrutement',
              description: 'Rédaction d’offres, présélection de profils et accompagnement lors des entretiens.',
            },
            {
              name: 'Intégration',
              description: 'Préparation du parcours d’accueil pour faciliter la prise de poste des nouveaux arrivants.',
            },
            {
              name: "Gestion d'équipe",
              description: 'Coordination des tâches, communication fluide et suivi de la dynamique collective.',
            },
            {
              name: 'Gestion des conflits',
              description: 'Écoute neutre, médiation et recherche de solutions constructives en milieu de travail.',
            },
            {
              name: 'Gestion des talents',
              description: 'Identification des potentiels et accompagnement du développement des compétences internes.',
            },
            {
              name: 'Contrats',
              description: 'Préparation, relecture et suivi des échéances contractuelles des collaborateurs.',
            },
          ],
        },
        {
          id: 'digital',
          category: 'Digital',
          description: 'Création de présence en ligne et visibilité durable grâce aux outils web et éditoriaux.',
          image: poleDigitalImg,
          imageAlt: 'Ordinateur de conception web sur un bureau lumineux aux accents orange et bleu',
          items: [
            {
              name: 'WordPress',
              description: 'Mise en place, personnalisation et maintenance de sites vitrines ou professionnels.',
            },
            {
              name: 'SaaS',
              description: 'Conception fonctionnelle et déploiement d’applications web utiles à la gestion d’activité.',
            },
            {
              name: 'SEO',
              description: 'Optimisation de la structure et des contenus pour améliorer le positionnement sur les moteurs de recherche.',
            },
            {
              name: 'Community management',
              description: 'Planification éditoriale, publication et interaction régulière avec l’audience en ligne.',
            },
            {
              name: 'Canva',
              description: 'Réalisation de visuels soignés et cohérents pour les réseaux sociaux et supports de communication.',
            },
            {
              name: 'Veille digitale',
              description: 'Suivi continu des tendances web, outils émergents et bonnes pratiques du secteur.',
            },
          ],
        },
        {
          id: 'ia',
          category: 'IA',
          description: 'Utilisation pratique de l’intelligence artificielle pour accélérer la rédaction, l’analyse et la productivité.',
          image: poleIaImg,
          imageAlt: 'Prisme optique lumineux et poste de travail minimaliste dédié à l’intelligence artificielle',
          items: [
            {
              name: 'ChatGPT',
              description: 'Assistance à la rédaction, structuration d’idées, synthèse de documents et recherche rapide.',
            },
            {
              name: 'Claude',
              description: 'Analyse approfondie de textes longs, rédaction structurée et aide à la conception de projets.',
            },
          ],
        },
        {
          id: 'youtube',
          category: 'YouTube',
          description: 'Maîtrise complète du cycle de production et de croissance d’une chaîne YouTube professionnelle.',
          image: poleYoutubeImg,
          imageAlt: 'Studio vidéo YouTube avec caméra sur trépied et microphone professionnel',
          items: [
            {
              name: 'Stratégie éditoriale et ligne de chaîne',
              description: 'Définition du positionnement, de la cible et du calendrier de publication régulier.',
            },
            {
              name: 'Recherche de sujets et scripts',
              description: 'Veille thématique et écriture de scripts structurés pour maintenir l’attention du public.',
            },
            {
              name: 'Tournage, cadrage et prise de son',
              description: 'Préparation de l’éclairage, du cadre et d’une captation audio claire et exploitable.',
            },
            {
              name: 'Montage vidéo et rythme',
              description: 'Assemblage dynamique, coupes propres, sous-titres et habillage cohérent des vidéos.',
            },
            {
              name: 'Création de miniatures attractives',
              description: 'Conception de visuels lisibles et percutants pour encourager le clic sur chaque vidéo.',
            },
            {
              name: 'SEO YouTube (titres, descriptions, tags)',
              description: 'Optimisation des métadonnées pour favoriser la découvrabilité sur la recherche et les suggestions.',
            },
            {
              name: 'Animation de communauté et modération',
              description: 'Réponses aux commentaires, échanges dans l’onglet communauté et maintien d’un cadre sain.',
            },
            {
              name: 'Analyse des performances (YouTube Studio)',
              description: 'Lecture du taux de clic, de la rétention et des sources de trafic pour ajuster les formats.',
            },
            {
              name: 'Monétisation et partenariats',
              description: 'Préparation des critères de monétisation, collaborations de marque et diversification des revenus.',
            },
          ],
          proof: {
            label: 'Revenu généré',
            imageUrl: SHARED_MEDIA.youtubeProof,
            imageAlt: 'Capture YouTube Studio présentant les revenus estimés générés : 6 089,98 $US',
          },
        },
        {
          id: 'outils',
          category: 'Outils',
          description: 'Maîtrise quotidienne de la suite bureautique pour documenter, analyser et présenter efficacement.',
          image: poleOutilsImg,
          imageAlt: 'Tablette présentant un graphique, carnet de notes et stylo sur un plateau en bois',
          items: [
            {
              name: 'Word',
              description: 'Mise en forme propre de courriers, rapports, procédures et documents administratifs.',
            },
            {
              name: 'Excel',
              description: 'Tableaux de suivi, formules courantes, organisation de données et synthèses chiffrées.',
            },
            {
              name: 'PowerPoint',
              description: 'Création de présentations structurées et lisibles pour réunions et soutenances.',
            },
          ],
        },
        {
          id: 'atouts',
          category: 'Atouts',
          description: 'Qualités transversales qui renforcent la fiabilité et l’efficacité au sein d’une équipe ou d’un projet.',
          image: poleAtoutsImg,
          imageAlt: 'Blocs géométriques minimalistes et boussole en laiton symbolisant l’analyse et l’initiative',
          items: [
            {
              name: "Esprit d'analyse",
              description: 'Capacité à examiner les situations avec recul pour identifier les points de blocage et priorités.',
            },
            {
              name: 'Force de proposition',
              description: 'Initiative pour recommander des améliorations concrètes et des solutions adaptées.',
            },
          ],
        },
      ],
    },
    education: {
      title: 'Formation',
      verifyCertificateLabel: 'Vérifier mon certificat',
      items: [
        {
          id: 'isc-2026',
          year: '2026',
          degree: 'Licence en GRH',
          institution: 'ISC Lubumbashi',
        },
        {
          id: 'claude-101',
          year: 'Certificat',
          degree: 'Claude 101',
          institution: 'Skilljar',
          certificateUrl: 'https://verify.skilljar.com/c/jusjt9i5rzt2',
        },
        {
          id: 'marketing-influence',
          year: 'Certificat',
          degree: "Marketing d'influence",
          institution: 'Cursa',
          certificateUrl: 'https://cursa.app/fr/mon-certificat/certec8a21e090b6fb1e9bb56c662180e9c1',
        },
        {
          id: 'eloges-2014',
          year: '2014',
          degree: 'Diplôme en pédagogie générale',
          institution: 'CS Les Éloges',
        },
      ],
    },
    languages: {
      title: 'Langues',
      items: [
        { id: 'fr', name: 'Français', level: 'Professionnel', barWidth: 'w-full' },
        { id: 'sw', name: 'Swahili', level: 'Professionnel', barWidth: 'w-full' },
        { id: 'ln', name: 'Lingala', level: 'Intermédiaire', barWidth: 'w-2/3' },
        { id: 'en', name: 'Anglais', level: 'Intermédiaire', barWidth: 'w-2/3' },
      ],
    },
    blogPage: {
      kicker: 'Blog',
      title: 'Disponible bientôt',
      text: 'Cette page est en cours de préparation. Les articles seront publiés ici prochainement.',
      backButton: 'Retour au portfolio',
    },
    optional: {
      projectsTitle: 'Projets',
      blogTitle: 'Blog',
      projects: [],
      blog: [],
    },
    contact: {
      title: 'Contact',
      subtitle: 'Disponible pour de nouveaux projets web, missions de création de contenu ou opportunités en gestion des ressources humaines.',
      locationLabel: 'Localisation',
      location: SHARED_MEDIA.location,
      emailLabel: 'E-mail',
      email: SHARED_MEDIA.email,
      copyButton: 'Copier',
      copiedButton: 'Copié',
      copyAria: "Copier l'adresse e-mail",
      whatsappLabel: 'WhatsApp direct',
      whatsappDisplay: SHARED_MEDIA.whatsappDisplay,
      whatsappUrl: SHARED_MEDIA.whatsappUrl,
      formTitle: 'Envoyer un message',
      requiredNote: '* Champs requis',
      quickSubjectLabel: 'Sujet rapide',
      quickSubjects: ['Site WordPress / SaaS', 'Appui RH / Emploi', 'Création de contenu'],
      nameLabel: 'Nom complet *',
      namePlaceholder: 'Votre nom',
      emailFieldLabel: 'Adresse e-mail *',
      emailPlaceholder: 'vous@exemple.com',
      subjectLabel: 'Objet',
      subjectPlaceholder: 'Création de site, opportunité RH, collaboration...',
      messageLabel: 'Message *',
      messagePlaceholder: 'Décrivez votre besoin ou votre proposition...',
      submitButton: 'Envoyer le message',
      submittingButton: 'Envoi en cours...',
      validationError: 'Veuillez renseigner votre nom, votre adresse e-mail et votre message.',
      defaultSubject: 'Nouveau message depuis le portfolio',
      successMessage: (name, email) => `Merci ${name}, votre message a bien été envoyé à ${email}.`,
      web3SuccessMessage: (name, email) => `Merci ${name}, votre message a bien été transmis à ${email}.`,
      autoSendError: "L'envoi automatique a échoué. Vous pouvez m'écrire directement sur lucson.luckson@gmail.com ou WhatsApp.",
      mailtoFallbackSubject: (name) => `Contact portfolio — ${name}`,
      mailtoOpenedMessage: (email) => `Votre messagerie a été ouverte avec le message prêt à envoyer à ${email}.`,
      formspreeEndpoint: SHARED_MEDIA.formspreeEndpoint,
      web3formsKey: SHARED_MEDIA.web3formsKey,
    },
    midBand: {
      kicker: 'Web · RH · Contenu',
      title: 'Besoin d’un appui concret sur votre prochain projet ?',
      text: 'De la mise en ligne WordPress ou SaaS au suivi administratif RH et à la création vidéo YouTube, échangeons simplement.',
      button: 'Discuter du projet',
    },
    orangeCta: {
      kicker: 'Disponible maintenant',
      title: 'Donnons vie à vos projets web et RH.',
      text: 'Basé à Lubumbashi, RDC — réponse rapide par e-mail ou directement sur WhatsApp.',
      primaryButton: 'Envoyer un message',
      whatsappButton: 'Écrire sur WhatsApp',
    },
    footer: {
      backToTop: 'Haut de page ↑',
    },
  },

  en: {
    nav: {
      mainAria: 'Primary navigation',
      mobileAria: 'Mobile navigation',
      footerAria: 'Footer links',
      homeAria: 'Luckson Ngoy — Back to top',
      activeLabel: 'Active',
      lightLabel: 'Light',
      darkLabel: 'Dark',
      switchToLightAria: 'Switch to light theme',
      switchToDarkAria: 'Switch to dark theme',
      openMenuAria: 'Open menu',
      closeMenuAria: 'Close menu',
      switchLangAria: 'Switch language (French / English)',
      links: {
        about: 'About',
        services: 'Services',
        skills: 'Skills',
        education: 'Education',
        projects: 'Projects',
        blog: 'Blog',
        contact: 'Contact',
      },
    },
    identity: {
      name: 'Luckson Ngoy',
      portfolioLabel: 'Professional portfolio',
      roles: [
        'Webmaster',
        'Web Developer',
        'Human Resources Manager',
        'Professional YouTuber',
        'Content Creator',
        'Blogger',
      ],
      tagline: 'Web and HR solutions to move your projects forward',
      ctaWork: "Let's work together",
      ctaCv: 'Download my CV',
      ctaCvChecking: 'Checking...',
      cvUrl: SHARED_MEDIA.cvUrl,
      cvMissingNotice:
        'The cv.pdf file has not been uploaded to the server yet. Please contact me below to receive it directly via email or WhatsApp.',
      cvErrorNotice:
        'Unable to access cv.pdf right now. Please contact me below to receive it directly.',
      heroImage: SHARED_MEDIA.portrait,
      heroImageAlt: 'Professional portrait of Luckson Ngoy',
      overviewStrip: [
        {
          label: 'Education',
          value: "Bachelor's in HRM",
          detail: 'ISC Lubumbashi · 2026',
        },
        {
          label: 'Focus',
          value: 'Web & Human Resources',
          detail: 'WordPress · SaaS · SEO · AI',
        },
        {
          label: 'Languages',
          value: '4 languages',
          detail: 'French · Swahili · Lingala · English',
        },
        {
          label: 'Base',
          value: 'Lubumbashi, DRC',
          detail: 'Direct email & WhatsApp',
        },
      ],
      rotatorPrefix: 'Solutions for your',
      rotatorWords: ['websites.', 'HR projects.', 'content.', 'AI tools.', 'websites.'],
      mockupAiTitle: 'AI Assistant',
      mockupAiPrompt: 'Structure a plan?',
      mockupAiReply: 'ChatGPT & Claude ready.',
      toolsMarquee: [
        'WordPress',
        'SaaS',
        'SEO',
        'YouTube Studio',
        'Canva',
        'ChatGPT',
        'Claude',
        'Recruitment',
        'HR Contracts',
        'Excel',
        'Word',
        'PowerPoint',
      ],
    },
    about: {
      title: 'About',
      text: 'With a Bachelor’s degree in Human Resource Management (ISC Lubumbashi, 2026), I combine core HR fundamentals with digital skills: WordPress, SEO, community management, content creation, and AI tools.',
      pillars: [
        {
          index: '01',
          title: 'HR Fundamentals',
          text: 'Personnel administration, employee record keeping, recruitment, onboarding, and talent management.',
        },
        {
          index: '02',
          title: 'Digital & AI Skills',
          text: 'WordPress, SaaS, SEO, community management, content creation, and daily use of ChatGPT and Claude.',
        },
      ],
    },
    services: {
      title: 'Services',
      subtitle: 'Hands-on support for businesses, institutions, and project owners.',
      items: [
        {
          id: 'wordpress',
          title: 'WordPress Websites',
          description: 'Creation, customization, and management of fast, well-structured WordPress websites.',
        },
        {
          id: 'saas',
          title: 'Professional SaaS',
          description: 'Design and deployment of web applications and SaaS tools tailored to your operations.',
        },
        {
          id: 'cm-seo',
          title: 'Community Management & SEO',
          description: 'Online community engagement, digital monitoring, and search engine optimization.',
        },
        {
          id: 'content',
          title: 'Content Creation',
          description: 'Production of editorial content, Canva visuals, and professional video formats.',
        },
        {
          id: 'hr-support',
          title: 'HR Support',
          description: 'Personnel administration, recruitment, onboarding, contracts, and file tracking.',
        },
      ],
      ctaCard: {
        kicker: 'Collaboration',
        title: 'Have a web project or HR need?',
        text: "Let's discuss your goals and timeline directly.",
        button: 'Contact me',
      },
    },
    skills: {
      title: 'Skills',
      subtitle: 'Detailed capabilities across human resources, digital, AI tools, YouTube, and office software.',
      expandButton: 'Expand',
      expandAriaPrefix: 'Expand',
      closeLightboxAria: 'Close image',
      groups: [
        {
          id: 'rh',
          category: 'HR',
          description: 'Structuring the human resources function, from recruitment to day-to-day administrative follow-up.',
          image: poleRhImg,
          imageAlt: 'Organized human resources folders on a warm minimalist desk',
          items: [
            {
              name: 'Personnel administration',
              description: 'Management of staff movements, absences, leave tracking, and routine administrative duties.',
            },
            {
              name: 'Record keeping',
              description: 'Structured filing, updating, and archiving of individual employee records.',
            },
            {
              name: 'HR reporting',
              description: 'Preparation of clear HR summaries and reports to support decision-making.',
            },
            {
              name: 'Recruitment',
              description: 'Job posting, candidate screening, and support during hiring interviews.',
            },
            {
              name: 'Onboarding',
              description: 'Organizing welcoming processes so new hires settle into their roles smoothly.',
            },
            {
              name: 'Team management',
              description: 'Task coordination, clear communication, and maintaining positive team dynamics.',
            },
            {
              name: 'Conflict resolution',
              description: 'Neutral listening, mediation, and constructive problem-solving in the workplace.',
            },
            {
              name: 'Talent management',
              description: 'Identifying high-potential profiles and supporting internal skill development.',
            },
            {
              name: 'Contracts',
              description: 'Drafting, reviewing, and tracking employee contract terms and deadlines.',
            },
          ],
        },
        {
          id: 'digital',
          category: 'Digital',
          description: 'Building an effective online presence and lasting visibility through web and editorial tools.',
          image: poleDigitalImg,
          imageAlt: 'Web design laptop on a sunlit desk with orange and royal blue accents',
          items: [
            {
              name: 'WordPress',
              description: 'Setup, customization, and maintenance of showcase or business websites.',
            },
            {
              name: 'SaaS',
              description: 'Functional design and rollout of web applications supporting daily business operations.',
            },
            {
              name: 'SEO',
              description: 'Structure and content optimization to improve rankings on search engines.',
            },
            {
              name: 'Community management',
              description: 'Editorial planning, publishing, and consistent engagement with online audiences.',
            },
            {
              name: 'Canva',
              description: 'Creation of clean, consistent visuals for social media and communication materials.',
            },
            {
              name: 'Digital monitoring',
              description: 'Ongoing tracking of web trends, emerging tools, and industry best practices.',
            },
          ],
        },
        {
          id: 'ia',
          category: 'AI',
          description: 'Practical use of artificial intelligence to speed up writing, analysis, and productivity.',
          image: poleIaImg,
          imageAlt: 'Optical glass prism refracting soft light on a minimalist AI workstation',
          items: [
            {
              name: 'ChatGPT',
              description: 'Assistance with drafting, structuring ideas, summarizing documents, and quick research.',
            },
            {
              name: 'Claude',
              description: 'Deep analysis of long documents, structured writing, and project design support.',
            },
          ],
        },
        {
          id: 'youtube',
          category: 'YouTube',
          description: 'End-to-end mastery of producing and growing a professional YouTube channel.',
          image: poleYoutubeImg,
          imageAlt: 'YouTube creator studio setup with mirrorless camera and condenser microphone',
          items: [
            {
              name: 'Channel strategy & positioning',
              description: 'Defining channel focus, target audience, and a consistent publishing schedule.',
            },
            {
              name: 'Topic research & scripting',
              description: 'Researching trending subjects and writing structured scripts that retain viewer attention.',
            },
            {
              name: 'Filming, framing & audio',
              description: 'Setting up lighting, framing, and clean, clear audio recording.',
            },
            {
              name: 'Video editing & pacing',
              description: 'Dynamic assembly, clean cuts, subtitles, and consistent visual packaging.',
            },
            {
              name: 'Thumbnail design',
              description: 'Crafting clear, compelling thumbnails designed to drive click-through rates.',
            },
            {
              name: 'YouTube SEO (titles, descriptions, tags)',
              description: 'Optimizing metadata to boost discoverability across search and suggested feeds.',
            },
            {
              name: 'Community engagement & moderation',
              description: 'Replying to comments, posting updates, and keeping discussions welcoming and constructive.',
            },
            {
              name: 'Performance analytics (YouTube Studio)',
              description: 'Reading CTR, retention curves, and traffic sources to refine future videos.',
            },
            {
              name: 'Monetization & partnerships',
              description: 'Meeting monetization milestones, managing brand collaborations, and diversifying revenue.',
            },
          ],
          proof: {
            label: 'Revenue generated',
            imageUrl: SHARED_MEDIA.youtubeProof,
            imageAlt: 'YouTube Studio screenshot showing estimated revenue generated: $6,089.98 USD',
          },
        },
        {
          id: 'outils',
          category: 'Tools',
          description: 'Everyday command of office software for documenting, analyzing, and presenting clearly.',
          image: poleOutilsImg,
          imageAlt: 'Tablet showing a clean chart beside a cream notebook and pen on a walnut tray',
          items: [
            {
              name: 'Word',
              description: 'Clean formatting of letters, reports, procedures, and administrative documents.',
            },
            {
              name: 'Excel',
              description: 'Tracking spreadsheets, essential formulas, data organization, and numeric summaries.',
            },
            {
              name: 'PowerPoint',
              description: 'Creation of structured, readable slide decks for meetings and presentations.',
            },
          ],
        },
        {
          id: 'atouts',
          category: 'Strengths',
          description: 'Core qualities that strengthen reliability and impact across teams and projects.',
          image: poleAtoutsImg,
          imageAlt: 'Minimalist geometric blocks and brass compass symbolizing analysis and initiative',
          items: [
            {
              name: 'Analytical mindset',
              description: 'Ability to step back, diagnose bottlenecks, and prioritize effectively.',
            },
            {
              name: 'Proactive initiative',
              description: 'Taking initiative to recommend concrete improvements and tailored solutions.',
            },
          ],
        },
      ],
    },
    education: {
      title: 'Education',
      verifyCertificateLabel: 'Verify my certificate',
      items: [
        {
          id: 'isc-2026',
          year: '2026',
          degree: "Bachelor's in HRM",
          institution: 'ISC Lubumbashi',
        },
        {
          id: 'claude-101',
          year: 'Certificate',
          degree: 'Claude 101',
          institution: 'Skilljar',
          certificateUrl: 'https://verify.skilljar.com/c/jusjt9i5rzt2',
        },
        {
          id: 'marketing-influence',
          year: 'Certificate',
          degree: 'Influencer Marketing',
          institution: 'Cursa',
          certificateUrl: 'https://cursa.app/fr/mon-certificat/certec8a21e090b6fb1e9bb56c662180e9c1',
        },
        {
          id: 'eloges-2014',
          year: '2014',
          degree: 'Diploma in General Pedagogy',
          institution: 'CS Les Éloges',
        },
      ],
    },
    languages: {
      title: 'Languages',
      items: [
        { id: 'fr', name: 'French', level: 'Professional', barWidth: 'w-full' },
        { id: 'sw', name: 'Swahili', level: 'Professional', barWidth: 'w-full' },
        { id: 'ln', name: 'Lingala', level: 'Intermediate', barWidth: 'w-2/3' },
        { id: 'en', name: 'English', level: 'Intermediate', barWidth: 'w-2/3' },
      ],
    },
    blogPage: {
      kicker: 'Blog',
      title: 'Coming soon',
      text: 'This page is currently being prepared. Articles will be published here soon.',
      backButton: 'Back to portfolio',
    },
    optional: {
      projectsTitle: 'Projects',
      blogTitle: 'Blog',
      projects: [],
      blog: [],
    },
    contact: {
      title: 'Contact',
      subtitle: 'Available for new web projects, content creation assignments, or human resources opportunities.',
      locationLabel: 'Location',
      location: 'Lubumbashi, DRC',
      emailLabel: 'Email',
      email: SHARED_MEDIA.email,
      copyButton: 'Copy',
      copiedButton: 'Copied',
      copyAria: 'Copy email address',
      whatsappLabel: 'Direct WhatsApp',
      whatsappDisplay: SHARED_MEDIA.whatsappDisplay,
      whatsappUrl: SHARED_MEDIA.whatsappUrl,
      formTitle: 'Send a message',
      requiredNote: '* Required fields',
      quickSubjectLabel: 'Quick subject',
      quickSubjects: ['WordPress / SaaS site', 'HR support / Job', 'Content creation'],
      nameLabel: 'Full name *',
      namePlaceholder: 'Your name',
      emailFieldLabel: 'Email address *',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Website build, HR opportunity, collaboration...',
      messageLabel: 'Message *',
      messagePlaceholder: 'Describe your project or inquiry...',
      submitButton: 'Send message',
      submittingButton: 'Sending...',
      validationError: 'Please enter your name, email address, and message.',
      defaultSubject: 'New message from portfolio',
      successMessage: (name, email) => `Thank you ${name}, your message has been sent to ${email}.`,
      web3SuccessMessage: (name, email) => `Thank you ${name}, your message has been delivered to ${email}.`,
      autoSendError: 'Automatic sending failed. You can reach me directly at lucson.luckson@gmail.com or WhatsApp.',
      mailtoFallbackSubject: (name) => `Portfolio inquiry — ${name}`,
      mailtoOpenedMessage: (email) => `Your email client has opened with your message ready to send to ${email}.`,
      formspreeEndpoint: SHARED_MEDIA.formspreeEndpoint,
      web3formsKey: SHARED_MEDIA.web3formsKey,
    },
    midBand: {
      kicker: 'Web · HR · Content',
      title: 'Need hands-on support for your next project?',
      text: 'From launching a WordPress or SaaS site to HR administration and YouTube content creation, let’s talk directly.',
      button: 'Discuss your project',
    },
    orangeCta: {
      kicker: 'Available now',
      title: 'Let’s bring your web and HR projects to life.',
      text: 'Based in Lubumbashi, DRC — quick response via email or directly on WhatsApp.',
      primaryButton: 'Send a message',
      whatsappButton: 'Message on WhatsApp',
    },
    footer: {
      backToTop: 'Back to top ↑',
    },
  },
};
