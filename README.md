# Zero Vital scene manager

## Objectifs

1. Remplacer l’usage de « Stream Control » par une solution plus moderne, complète et personnalisable ;
2. Avoir des scènes plus jolies, plus propres ;
3. Faciliter la gestion des scènes dans OBS, avec moins de sources à manipuler, plus simples à importer/exporter.

## Utlisation

Télécharger l’archive et la décompresser où vous voulez.

Pour chaque scène dans OBS, importer le fichier HTML correspondant se trouvant dans `/resources/scenes/`.
Pour la scène « versus », il y a deux fichiers :

- `versus-layout` pour le layout général, avec la capture d’un côté et la colonne d’infos de l’autre ;
- `versus-scoreboard` pour l’overlay avec les joueurs, le score, etc.

Dans les propriétés de la source, activer le rafraîchissement quand la scène devient active.  
Utiliser un filtre `Color Key` et cibler la couleur verte pour la rendre transparente et laisser apparaître les captures ou webcams derrière.

<img width="1920" height="1080" alt="{0B84CB4E-C546-49CF-BBF0-04631C8D0B5C}" src="https://github.com/user-attachments/assets/200cc834-b8fa-4057-89cf-b36f055232b2" />

Ensuite, lancer `Zero Vital scene manager.exe` pour configurer les textes et autres infos dans les scènes.

<img width="756" height="723" alt="{AA6BF647-0DE3-4B9F-94F3-D57F495D24A2}" src="https://github.com/user-attachments/assets/5a7de070-ab53-4ea8-8442-2c744db6be1a" />

« Enregistrer » met à jour un fichier de configuration qui est ensuite lu par chaque scène, toutes les 5 secondes.

## Code

Le projet utilise [Electron](https://www.electronjs.org/) pour créer une application à base de pages web. C’est la première fois que je l’utilise, probablement un piètre modèle à copier.  
[Electron Forge](https://www.electronforge.io) est utilisé pour les builds.

Télécharger le code source, puis `npm install` pour récupérer la tuyauterie d’Electron. Lancer `npm run make` pour build l’application.  
Pour ajouter un logo de jeu, ajouter une entrée dans `config-index.json` et ajouter l’image (`png`) dans `/scenes/img/games/`.
