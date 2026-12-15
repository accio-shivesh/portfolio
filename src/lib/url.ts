// Every internal link and asset goes through u(), so the site works under any `base`
// (today '/portfolio', served at https://accio-shivesh.github.io/portfolio/).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a root-relative path ('/about/', '/#contact', '/resume.pdf') with the site base. */
export const u = (path = '/') => `${base}${path.startsWith('/') ? path : `/${path}`}`;
