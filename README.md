# TP 2 : Gestion de l'etat local et interactions utilisateurs

## Description

Ce TP a pour objectif de mettre en pratique la gestion de l'etat local
dans React avec le hook useState, la gestion des interactions utilisateur
via des evenements, la creation de formulaires controles, ainsi que
l'utilisation du hook useEffect pour gerer les effets de bord.

---

## Technologies utilisees

- React (via Create React App)
- JavaScript ES6
- JSX
- Hook useState
- Hook useEffect

---

## Structure du projet

src/
├── App.js
├── Incrementeur.js
├── AfficheurMessage.js
├── SaisieUtilisateur.js
├── IncrementeurEffet.js
├── TexteDynamique.js
├── FormulaireInscription.js
├── CompteurTitre.js
└── index.js

---

## Composants realises

### Incrementeur
Compteur simple utilisant useState. Affiche le nombre de clics et
permet de l'incrementer via un bouton.

### AfficheurMessage
Affiche un texte par defaut qui se met a jour au clic sur un bouton
via useState et onClick.

### SaisieUtilisateur
Formulaire controle avec un champ prenom. Utilise onChange pour mettre
a jour l'etat et onSubmit pour afficher une alerte.

### IncrementeurEffet
Compteur avec useEffect qui affiche un message dans la console a chaque
changement de valeur.

### TexteDynamique
Exercice 1 : affiche un texte different a chaque clic en parcourant
un tableau de messages predefinies.

### FormulaireInscription
Exercice 2 : formulaire controle avec deux champs (prenom et email)
qui affiche les valeurs saisies a la soumission.

### CompteurTitre
Exercice 3 : compteur qui utilise useEffect pour modifier dynamiquement
le titre de l'onglet du navigateur.

---

## Methodes utilisees

**Hook useState :** utilise dans chaque composant pour stocker et mettre
a jour les donnees dynamiques. Chaque modification de l'etat provoque
un nouveau rendu du composant.

**Evenements onClick, onChange et onSubmit :** onClick declenche une
action au clic, onChange met a jour l'etat a chaque saisie, et onSubmit
intercepte la soumission d'un formulaire.

**Formulaires controles :** la valeur de chaque champ est liee a une
variable d'etat via la prop value et mise a jour via onChange.

**Hook useEffect :** declenche des effets de bord apres chaque rendu.
Le tableau de dependances controle precisement quand l'effet s'execute.

**Modification de document.title :** la propriete document.title est
modifiee depuis un useEffect pour mettre a jour le titre de l'onglet
en temps reel.

---

## Resultats obtenus

![alt text](image.png)

---