# Cahier des charges - App d'apprentissage de la guitare

## 1. Contexte

Ce projet vise à construire une application web d'apprentissage de la guitare pour un public débutant total.

L'objectif n'est pas de créer une plateforme complète et complexe dès le départ, mais un outil simple, progressif et guidé qui permette d'apprendre les bases de la guitare sans connaissance préalable en musique.

L'application doit fonctionner comme un tuteur personnel numérique :
- expliquer une notion à la fois,
- proposer un exercice court,
- donner un retour clair,
- enregistrer la progression,
- guider l'utilisateur vers l'étape suivante.

## 2. Objectif du produit

L'app doit permettre à une personne qui n'a aucune base musicale de :
- prendre en main l'instrument,
- comprendre les gestes essentiels,
- apprendre à accorder sa guitare,
- jouer ses premiers accords,
- enchaîner quelques accords simples,
- jouer un ou plusieurs morceaux très simples,
- garder une routine de pratique régulière.

## 3. Public cible

Le produit s'adresse principalement à :
- des débutants complets en guitare,
- des personnes qui ne lisent pas le solfège,
- des utilisateurs autonomes qui veulent apprendre à leur rythme,
- des personnes qui veulent une application claire, sans surcharge d'informations.

## 4. Intention produit

Le produit doit rester centré sur l'apprentissage progressif.

Il ne doit pas chercher, dans un premier temps, à :
- couvrir toute la théorie musicale,
- proposer un catalogue immense de morceaux,
- reproduire un simulateur avancé de professeur,
- gérer une communauté ou des fonctionnalités sociales.

Le but est d'obtenir une première version utile, simple à construire, et réellement employable pour apprendre la guitare depuis zéro.

## 5. Fonctionnement général

Le parcours utilisateur doit être très guidé :
1. L'utilisateur indique qu'il débute complètement.
2. L'app propose une première séance courte.
3. Une leçon explique un seul objectif.
4. Un exercice permet de pratiquer immédiatement.
5. L'app confirme la réussite ou propose de recommencer.
6. La progression est enregistrée.
7. La prochaine session reprend au bon endroit.

## 6. Fonctionnalités MVP

### 6.1 Onboarding

L'onboarding doit permettre de :
- définir le niveau de départ,
- choisir l'objectif principal,
- choisir un rythme de pratique,
- lancer directement le premier module.

Exemples d'objectifs :
- apprendre les bases,
- jouer des accords,
- jouer des chansons simples,
- pratiquer 5 à 20 minutes par jour.

### 6.2 Parcours d'apprentissage

Le contenu doit être organisé en modules progressifs.

Proposition de séquence :
1. Découvrir la guitare
2. Tenir l'instrument correctement
3. Comprendre les cordes et les frettes
4. Accorder la guitare
5. Jouer des cordes à vide
6. Comprendre le rythme
7. Apprendre les premiers accords
8. Enchaîner les accords
9. Jouer un premier morceau simple

### 6.3 Leçons

Chaque leçon doit :
- avoir un objectif unique,
- être courte,
- utiliser un vocabulaire simple,
- montrer visuellement les positions,
- proposer une action immédiate,
- valider la compréhension avant de passer à la suite.

### 6.4 Exercices pratiques

L'application doit proposer des exercices guidés :
- maintien de position,
- corde à vide,
- rythme simple,
- changements d'accords,
- répétitions chronométrées,
- mini-défis de validation.

### 6.5 Outils intégrés

Le MVP doit intégrer au minimum :
- un accordeur,
- un métronome,
- des diagrammes d'accords,
- un affichage du niveau ou de la progression,
- un historique des séances.

### 6.6 Suivi de progression

L'app doit permettre de visualiser :
- les modules terminés,
- la leçon en cours,
- le temps de pratique,
- les exercices à refaire,
- les prochaines étapes recommandées.

## 7. Hors périmètre MVP

Les éléments suivants sont volontairement exclus de la première version :
- reconnaissance audio avancée en temps réel,
- scoring fin de performance,
- grande bibliothèque de morceaux sous licence,
- théorie musicale avancée,
- solfège complet,
- réseau social,
- messagerie,
- système de compétition ou de classement.

## 8. Structure des écrans

### 8.1 Accueil

Affiche :
- la prochaine séance,
- le module en cours,
- l'état de progression,
- un accès rapide au métronome et à l'accordeur.

### 8.2 Leçon

Affiche :
- l'objectif de la leçon,
- une explication courte,
- une démonstration visuelle,
- un bouton pour lancer l'exercice.

### 8.3 Pratique

Affiche :
- l'exercice en cours,
- le minuteur,
- le tempo si nécessaire,
- les instructions étape par étape,
- un retour simple sur la réussite.

### 8.4 Progression

Affiche :
- les modules,
- les leçons complétées,
- les exercices à revoir,
- le temps passé à pratiquer.

## 9. Stack technique proposée

### 9.1 Oui, Laravel est possible

Oui, une stack web avec Laravel en backend est totalement adaptée à ce projet.

Laravel est une bonne base si l'objectif est de :
- structurer proprement les données,
- gérer les utilisateurs et la progression,
- exposer une API claire,
- garder une architecture simple à faire évoluer.

### 9.2 Proposition de stack

Option recommandée pour un premier MVP web :
- Backend : Laravel
- Base de données : PostgreSQL
- ORM : Eloquent
- Authentification : Laravel Breeze ou équivalent
- Frontend : React via Inertia, ou Vue si tu préfères rester plus proche de l'écosystème Laravel
- Style : Tailwind CSS
- Déploiement : un hébergement compatible Laravel + base managée

### 9.3 Pourquoi cette stack

Cette approche permet de :
- développer vite,
- garder une architecture lisible,
- séparer les données métier du rendu,
- faire évoluer l'app plus tard vers mobile ou PWA,
- éviter de partir sur une architecture trop lourde dès le début.

### 9.4 Point d'attention

Si tu veux un système de lecture audio, d'accordeur ou de méticuleux retours temps réel, le frontend devra probablement intégrer des briques JavaScript dédiées.

Laravel restera alors le socle métier, tandis que le frontend gèrera l'interaction temps réel.

## 10. Modèle de données minimal

Les entités minimales du projet peuvent être :
- User
- LearningPath
- Module
- Lesson
- Exercise
- PracticeSession
- ProgressRecord
- InstrumentSetting
- ReminderSetting

## 11. Critères de réussite

La première version sera considérée comme correcte si :
- un utilisateur débutant comprend immédiatement quoi faire,
- une première séance peut être terminée en moins de 10 minutes,
- la progression est visible,
- les outils de base sont accessibles rapidement,
- le parcours permet de revenir pratiquer sans se perdre.

## 12. Priorité de développement

### Phase 1
- structure du parcours,
- onboarding,
- leçons de base,
- accordeur,
- métronome,
- progression utilisateur.

### Phase 2
- exercices plus riches,
- morceaux simples,
- meilleure personnalisation,
- rappels de pratique,
- amélioration du contenu pédagogique.

### Phase 3
- feedback audio avancé,
- adaptation du niveau,
- extension du catalogue,
- fonctionnalités optionnelles plus poussées.

## 13. Décisions à confirmer au fil du projet

Ce document doit être mis à jour au fur et à mesure.

Points à confirmer ensuite :
- choix final du frontend,
- besoin ou non d'une PWA,
- forme exacte du feedback utilisateur,
- format du contenu pédagogique,
- niveau de détail des exercices,
- stratégie d'évolution vers mobile natif si nécessaire.

## 14. Version de travail

- Statut : brouillon fonctionnel
- Version : 0.1
- Date : 2026-04-14

