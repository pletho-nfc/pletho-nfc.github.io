window.CFG = {
  SUPABASE_URL: "https://VOTRE-PROJET.supabase.co",
  SUPABASE_KEY: "VOTRE_CLE_ANON_PUBLIQUE",
  // Calculée automatiquement selon l'endroit où le site est en ligne (Netlify, GitHub Pages, domaine...).
  // Pour la fixer, remplacez par exemple par : "https://mon-site.netlify.app/p.html?s="
  SITE_URL: new URL("p.html?s=", location.href.split(/[?#]/)[0]).href
};
