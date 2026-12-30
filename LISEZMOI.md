# Cartes NFC / pages de liens (version multi-comptes)

Chaque utilisateur crée son compte sur `dashboard.html`, règle sa page (liens, DA, logo) et programme sa carte NFC ou télécharge son QR. Une page par compte. Aucune intervention du développeur.

## Mise en route
1. Créez un projet Supabase, puis SQL Editor : collez `schema.sql` et lancez.
2. Authentication > Providers : gardez « Email » activé. Pour tester vite, désactivez « Confirm email » ; en production, gardez-le activé.
3. Authentication > URL Configuration : ajoutez l’adresse de `dashboard.html` dans « Redirect URLs » (nécessaire pour « mot de passe oublié »).
4. Renseignez `config.js` : URL et clé publique (anon ou publishable). Jamais la clé `service_role` ou `secret`. `SITE_URL` se calcule seule.
5. Mettez les fichiers en ligne en HTTPS (obligatoire pour l’écriture NFC).

## NFC
La carte contient uniquement le lien de la page. Le bouton « Écrire sur ma carte NFC » fonctionne avec Chrome sur Android ; sur iPhone, utiliser l’appli NFC Tools avec le lien. Puces conseillées : NTAG215 ou NTAG216.
