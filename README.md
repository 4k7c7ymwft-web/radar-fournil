# Radar Fournil : appli hors ligne (v1)

CRM de prospection des boulangeries, pâtisseries et chocolateries (Lyon, Est lyonnais, Ain).
Appli web installable : une fois ouverte et installée, elle marche **sans internet**.

## Contenu de la v1
- Design « Moderne épuré », pensé pour le téléphone.
- 🚦 Feux tricolores sur chaque prospect : 🟢 chaud, 🟠 à relancer / à vérifier, 🔴 prudence (procédure, fermé, opposition, visite mal passée), ⚪ faible potentiel.
- 📍 Autour de moi : avec le GPS, « tu es juste à côté de… », ce qu'il y a à y faire, et les prospects du coin sur une carte.
- ✍️ Compte-rendu de visite : 😀 / 😐 / 😕, notes, échantillons, à revisiter ou non, relance avec date et heure, rappel ⏰ ajouté à l'agenda du téléphone (fichier .ics).
- Repris de la version en ligne : score /100, offres Puratos, approche, tournées optimisées, agenda, veille SIRENE/BODACC, exports Excel/CSV, sauvegarde.
- Tout est enregistré dans le téléphone (IndexedDB). Rien n'est envoyé ailleurs.

## Nouveautés v2 (décembre 2026)
- 📍 Détection automatique des visites : après 3 min chez un boulanger (appli ouverte, GPS actif), l'appli propose de noter la visite.
- 🚗 Mode « tournée en cours » : arrêt suivant, itinéraire, appel, ✍️ Visité, ⏭️ Passer, progression et bilan de fin.
- 📸 Photos dans les fiches (gardées dans le téléphone, hors sauvegarde JSON) et 🎤 dictée du compte-rendu.
- 🕐 Ouvert / fermé maintenant, pour les établissements dont les horaires sont connus (OpenStreetMap).
- 🧪 Suivi des échantillons : liste « à récupérer », feu 🟠 après 7 jours, « ✓ Avis récupéré ».
- 📤 Partage d'un compte-rendu et du bilan du jour (e-mail, SMS, WhatsApp…).
- 📋 « Préparer pour Claude » : copie les notes et la fiche, ouvre Claude pour rédiger le compte-rendu ou préparer la visite.
- 🏆 Mes visites : calendrier du mois (visites par jour), série de jours d'affilée, objectif de la semaine, badges, et la liste de tous les établissements visités avec recherche et filtres.
- 📅 Tournée et relances dans l'agenda du téléphone (fichier .ics avec alarmes) : ce sont les notifications qui marchent même appli fermée.

## Nouvelles cibles (v2.1)
L'appli gère 4 types de cibles en plus des artisans : 🏭 fabriques et labos (IND, NAF 10.71A), 🍽️ traiteurs (TRA, 56.21Z), 🍴 restaurants (RES, 56.10A, 3 salariés et plus) et ☕ salons de thé (SDT). Chacun a son score, ses offres Puratos et son angle d'approche, et se filtre avec « Type de cible ». Les données de ces cibles s'ajoutent par un nouveau fichier `radar-fournil-donnees.json`, chargé dans Plus › Données › Mettre à jour la liste des prospects.

## Mise en ligne (une seule fois, gratuit)
L'appli doit être servie en HTTPS pour pouvoir s'installer et utiliser le GPS. Avec GitHub Pages :
1. Crée un compte sur github.com, puis un nouveau dépôt (par exemple `radar-fournil`).
2. « Add file › Upload files » : dépose le contenu du fichier `radar-fournil-site.zip` (après l'avoir décompressé).
3. Settings › Pages › Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
4. Quelques minutes après, l'adresse `https://<ton-compte>.github.io/radar-fournil/` est en ligne.

Le site public **ne contient pas** la liste des prospects.

## Sur le téléphone
1. Ouvre l'adresse (Safari sur iPhone, Chrome sur Android).
2. Premier lancement : « Choisir le fichier », puis `radar-fournil-donnees.json`.
3. Installe-la : iPhone, bouton Partager › « Sur l'écran d'accueil » ; Android, menu › « Installer l'application ».
4. Autorise la localisation pour « Autour de moi ».

## À savoir
- Les données restent dans l'appareil : fais une sauvegarde chaque semaine (Plus › Données › Télécharger la sauvegarde).
- Pas de synchronisation automatique entre téléphone et ordinateur : passe par sauvegarde / restauration.
- Les rappels à l'heure ne s'affichent que quand l'appli est ouverte. Pour une alarme fiable, utilise ⏰ (ajout à l'agenda du téléphone).
- Itinéraire Google Maps et liens vers les sources : internet nécessaire.

## Licences
Police Plus Jakarta Sans (SIL OFL, `fonts/OFL.txt`), SheetJS (Apache 2.0), carte : © contributeurs OpenStreetMap (ODbL).
