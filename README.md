# QSO Prep — Révision Licence Radioamateur (ANFR / HAREC)

Application web hors-ligne et sans dépendances pour apprendre et réviser le **certificat d'opérateur des services d'amateur (HAREC)** en France.

## Lancer l'application
- **Option 1 (instantanée)** : double-cliquez sur `index.html` pour l'ouvrir directement dans votre navigateur.
- **Option 2 (serveur local)** : double-cliquez sur `lancer.bat` ou lancez `python -m http.server 8080` dans ce dossier puis ouvrez `http://localhost:8080`.

## Fonctionnalités incluses
- **Tableau de bord** : suivi de progression par épreuve (Réglementation / Technique), série quotidienne, historique des examens blancs et accès direct à vos erreurs.
- **10 Cours structurés HAREC** : Réglementation (4 chapitres) et Technique (6 chapitres) avec synthèses « Essentiel ANFR » et schémas SVG (Loi d'Ohm, RLC, Superhétérodyne, Propagation ionosphérique).
- **Entraînement QCM libre** : 82 questions commentées + **générateur infini d'exercices chiffrés** (Loi d'Ohm, puissance, longueur d'onde, dipôle, dB, ROS, fréquence image, règle de Carson).
- **Examen Blanc ANFR officiel** : chronométré aux conditions réelles (Réglementation 20 Q / 15 min, Technique 20 Q / 30 min, ou Complet 40 Q / 45 min), barème officiel (+1 / 0 sans points négatifs, seuil 10/20) et correction complète.
- **Flashcards 3D** : révision interactive par thème (Essentiel HAREC, Réglementation, Technique, Code Q, Alphabet OTAN).
- **Boîte à outils RF & Morse CW** : calculateurs RF en direct, décodeur + quiz du code couleurs des résistances (SVG), synthétiseur et quiz auditif Code Morse via Web Audio API.
- **Mémentos filtrables** : bandes de fréquences France (ARCEP 2012-1241), Code Q, Alphabet phonétique OTAN, Classes d'émission UIT, Préfixes et Formulaire complet.
- **Profils par pseudo & Synchronisation multi-machines** : plusieurs pseudos sur un même poste, lien magique `#sync=QSO1...` et code de transfert compact avec CRC-16, fusion intelligente sans perte de progrès entre PC et smartphone, plus export/import `.json`.
