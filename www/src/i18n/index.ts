// Languages: English at the root, Portuguese (pt-PT) under /pt/ with its own
// slugs. The language of a page comes from its URL, so components call
// useLang(Astro.url) instead of passing a prop around.
//
// Shared strings (header, footer, form, consent) live here; copy used by a
// single page lives in that page's file in src/views/.

export type Lang = 'en' | 'pt';

// Every page that exists in both languages. Hosting and qrn are English only.
export const routes = {
  home: { en: '/', pt: '/pt/' },
  services: { en: '/services/', pt: '/pt/servicos/' },
  works: { en: '/works/', pt: '/pt/projetos/' },
  about: { en: '/about/', pt: '/pt/quem-somos/' },
  contact: { en: '/contact/', pt: '/pt/contacto/' },
  privacy: { en: '/privacy/', pt: '/pt/privacidade/' },
} as const;

export type Route = keyof typeof routes;

const ui = {
  en: {
    htmlLang: 'en',
    ogLocale: 'en_GB',
    nav: { label: 'Primary', services: 'SERVICES', works: 'WORKS', about: 'ABOUT', menu: 'MENU', contact: 'CONTACT US' },
    switchLabel: 'PT, ver em português', // written in the language it leads to
    footer: {
      home: 'NÍTIDA home',
      tagline: 'Digital work for clients with a vision.',
      nav: 'Nav',
      products: 'Products',
      connect: 'Connect',
      services: 'Services',
      works: 'Works',
      about: 'About',
      contact: 'Contact',
      privacy: 'Privacy',
    },
    consent: {
      text: 'Cookies? Only Google Analytics, so we know whether this works. No advertising.',
      more: 'Learn more',
      decline: 'Decline',
      accept: 'Accept',
    },
    form: {
      name: 'Name',
      namePlaceholder: 'Your name',
      email: 'Email',
      emailPlaceholder: 'you@company.com',
      needs: 'What do you need?',
      project: 'The project',
      projectPlaceholder: "What it is, who it's for, and what's in the way.",
      help: 'How can we help?',
      helpPlaceholder: 'A new site, an app, something that needs fixing?',
      submit: 'SEND ENQUIRY →',
      smallPrint: 'NO NEWSLETTER. NO SPAM.',
      // Read by the form's script through data-strings.
      script: {
        nameMissing: 'Enter your name.',
        emailMissing: 'Enter your email.',
        emailInvalid: 'Enter a valid email address.',
        projectMissing: 'Add a few words about the project.',
        sending: 'SENDING…',
        sent: 'Message sent. Talk soon.',
        failed: 'Failed to send. Please try again, or email info@nitida.pt directly.',
      },
    },
    homepageOf: (title: string) => `${title} homepage`,
  },
  pt: {
    htmlLang: 'pt-PT',
    ogLocale: 'pt_PT',
    nav: { label: 'Principal', services: 'SERVIÇOS', works: 'PROJETOS', about: 'QUEM SOMOS', menu: 'MENU', contact: 'FALE CONNOSCO' },
    switchLabel: 'EN, view in English',
    footer: {
      home: 'NÍTIDA, página inicial',
      tagline: 'Trabalho digital para quem sabe o que quer.',
      nav: 'Páginas',
      products: 'Produtos',
      connect: 'Contactos',
      services: 'Serviços',
      works: 'Projetos',
      about: 'Quem somos',
      contact: 'Fale connosco',
      privacy: 'Privacidade',
    },
    consent: {
      text: 'Cookies? Só os do Google Analytics, para percebermos se isto funciona. Publicidade, nenhuma.',
      more: 'Saber mais',
      decline: 'Recusar',
      accept: 'Aceitar',
    },
    form: {
      name: 'Nome',
      namePlaceholder: 'O seu nome',
      email: 'Email',
      emailPlaceholder: 'nome@empresa.pt',
      needs: 'Do que precisa?',
      project: 'O projeto',
      projectPlaceholder: 'O que quer fazer, para quem, e o que tem atrapalhado.',
      help: 'Como podemos ajudar?',
      helpPlaceholder: 'Um site novo, uma app, alguma coisa para arranjar?',
      submit: 'ENVIAR MENSAGEM →',
      smallPrint: 'SEM NEWSLETTERS NEM SPAM.',
      script: {
        nameMissing: 'Falta o nome.',
        emailMissing: 'Falta o email.',
        emailInvalid: 'Este email não parece estar certo.',
        projectMissing: 'Escreva pelo menos uma linha.',
        sending: 'A ENVIAR…',
        sent: 'Mensagem enviada. Obrigado, falamos em breve.',
        failed: 'A mensagem não seguiu. Tente outra vez ou escreva para info@nitida.pt.',
      },
    },
    homepageOf: (title: string) => `Página inicial do site ${title}`,
  },
};

export function useLang(url: URL) {
  const lang: Lang = /^\/pt(\/|$)/.test(url.pathname) ? 'pt' : 'en';
  const other: Lang = lang === 'pt' ? 'en' : 'pt';
  const path = url.pathname.replace(/\/?$/, '/');
  const route = (Object.keys(routes) as Route[]).find((r) => routes[r][lang] === path);
  return {
    lang,
    t: ui[lang],
    href: (r: Route) => routes[r][lang],
    // null on pages with no translation
    alternates: route ? routes[route] : null,
    switchHref: routes[route ?? 'home'][other],
  };
}
