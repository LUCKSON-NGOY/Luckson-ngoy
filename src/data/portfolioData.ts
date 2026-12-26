import lucksonPortrait from '../assets/luckson-portrait.png';
import youtubeRevenusImg from '../assets/youtube-revenus.png';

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
  items: SkillItem[];
  proof?: SkillProof;
}

export interface EducationItem {
  id: string;
  year: string;
  degree: string;
  institution: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  level: string;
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

export const PORTFOLIO_DATA = {
  identity: {
    name: 'Luckson Ngoy',
    roles: [
      'Webmaster',
      'Développeur web',
      'Gestionnaire des ressources humaines',
      'YouTubeur professionnel',
      'Créateur de contenus',
      'Blogueur',
    ],
    tagline: 'Des solutions web et RH pour faire avancer vos projets',
    cvUrl: '/cv.pdf',
    heroImage: lucksonPortrait,
    heroImageAlt: 'Portrait professionnel de Luckson Ngoy',
  },
  about: {
    title: 'À propos',
    text: "Licencié en GRH (ISC Lubumbashi, 2026), j'associe les fondamentaux des ressources humaines aux compétences digitales : WordPress, SEO, community management, création de contenu et outils d'IA.",
  },
  services: [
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
  ] as ServiceItem[],
  skills: [
    {
      id: 'rh',
      category: 'RH',
      description: 'Structuration de la fonction ressources humaines, du recrutement jusqu’au suivi administratif quotidien.',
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
        imageUrl: youtubeRevenusImg,
        imageAlt: 'Capture YouTube Studio présentant les revenus estimés générés : 6 089,98 $US',
      },
    },
    {
      id: 'outils',
      category: 'Outils',
      description: 'Maîtrise quotidienne de la suite bureautique pour documenter, analyser et présenter efficacement.',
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
  ] as SkillGroup[],
  education: [
    {
      id: 'isc-2026',
      year: '2026',
      degree: 'Licence en GRH',
      institution: 'ISC Lubumbashi',
    },
    {
      id: 'eloges-2014',
      year: '2014',
      degree: 'Diplôme en pédagogie générale',
      institution: 'CS Les Éloges',
    },
  ] as EducationItem[],
  languages: [
    { id: 'fr', name: 'Français', level: 'Professionnel' },
    { id: 'sw', name: 'Swahili', level: 'Professionnel' },
    { id: 'ln', name: 'Lingala', level: 'Intermédiaire' },
    { id: 'en', name: 'Anglais', level: 'Intermédiaire' },
  ] as LanguageItem[],
  // Sections optionnelles masquées automatiquement tant qu'elles restent vides.
  // Renseignez ces champs pour activer immédiatement leur affichage sur le site.
  optional: {
    projects: [] as ProjectItem[],
    blog: [] as BlogPostItem[],
  },
  contact: {
    location: 'Lubumbashi, RDC',
    email: 'lucson.luckson@gmail.com',
    whatsappDisplay: '+243 977 235 239',
    whatsappUrl: 'https://wa.me/243977235239',
    // Optionnel : collez votre identifiant Formspree (ex. "https://formspree.io/f/votre_id")
    // ou votre clé Web3Forms via la variable d'environnement VITE_FORMSPREE_ENDPOINT
    formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
    web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
  },
};
