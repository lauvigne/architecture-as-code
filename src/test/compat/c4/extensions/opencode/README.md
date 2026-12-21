# C4 dans OpenCode Desktop

Ouvrir les fichiers depuis l’arborescence habituelle du projet. Les documents sans vue C4 restent dans le lecteur Markdown d’origine. Un fichier contenant une vue `c4` affiche ses diagrammes dans son propre onglet. Le plugin conserve les SVG en mémoire et ne modifie aucun fichier source.

## Installation dans sdlc-agentic

Depuis `docs/wip/tools/likeC4`, exécuter `node extensions/opencode/build.js --project`. Cette commande assemble le plugin dans `.opencode/plugins/c4-preview/` à la racine du dépôt. Relancer cette commande après modification du moteur ou de l’extension.

1. Ouvrir le dépôt dans OpenCode Desktop avec son serveur local et recharger l’extension. Fermer l’ancien onglet C4 s’il était encore épinglé.
2. Ouvrir [l’index des exemples](../../examples/index.md). Il doit conserver le lecteur natif.
3. Ouvrir [shared-model.md](../../examples/shared-model.md). Les sections Services bancaires et Sécurité doivent chacune contenir un diagramme.
4. Activer **Live Preview** et remplacer `LR` par `TB` dans le premier bloc. Vérifier la rotation de la vue. **Lecture** masque le champ et conserve la simulation. **Abandonner le brouillon** recharge le fichier.
5. Revenir à l’index. Les commandes spécifiques aux diagrammes doivent disparaître.

Pour un autre dépôt, exécuter `node extensions/opencode/build.js` sans option puis copier le dossier généré `dist/c4-preview` dans le dossier `.opencode/plugins/` de ce dépôt. Pour retirer l’extension, retirer uniquement la copie du dossier `c4-preview` et relancer OpenCode.

## Comportement

- Le plugin vérifie toutes les 300 ms quel onglet Markdown est visible dans la session. Il lit le document lors de son ouverture puis surveille les changements sur disque. Un bloc JSON invalide reste consultable en source avec un diagnostic. Les mentions de C4 dans un exemple de code clôturé ne déclenchent pas le lecteur.
- OpenCode 2.6.4 attribue les lecteurs par extension pour toute la fenêtre. Si plusieurs documents Markdown sont visibles simultanément, le lecteur natif reste prioritaire. La commande **C4 · Activer ou désactiver le rendu dans les fichiers Markdown** suspend ou réactive la détection.
- **Source** affiche le Markdown enregistré. **Live Preview** ouvre un brouillon en mémoire dans l’onglet du document. Changer d’onglet, désactiver le rendu ou quitter le projet abandonne ce brouillon. Une modification externe pendant la simulation déclenche un avertissement.
- Les chemins JSON sont relatifs au fichier déclarant la référence et doivent rester dans le projet. Les inclusions distantes sont refusées. Voir le [guide du moteur](../../README.md), le [document autonome](../../examples/standalone.md) et la [vue externe](../../examples/shared-views.md).

## Vérification

Le plugin remplace les libellés SVG par des contours vectoriels Inter avant de les transmettre au lecteur natif. La table embarquée couvre le latin, les accents français et quelques symboles. Un caractère absent est représenté par un point d’interrogation. Les SVG du navigateur et de la CLI conservent leurs balises de texte.

La table est déjà fournie. Pour la régénérer, lancer `python3 generate-glyphs.py` depuis ce dossier avec fontTools et la police InterVariable de l’application macOS. Voir [la licence Inter](Inter-LICENSE.txt).

Depuis le dossier du moteur, exécuter `node --test tests/*.test.js`. Les tests OpenCode chargent le paquet assemblé dans une VM JavaScript avec les services de l’hôte simulés. Le scénario ci-dessus complète ces tests dans l’interface native.

Cible initiale : OpenCode Desktop 2.6.4, contrat GUI expérimental 1.22. Consulter la [documentation GUI](https://opencode.ai/docs/build/plugins/gui/) et le [chargement local des plugins](https://opencode.ai/docs/build/plugins/).
