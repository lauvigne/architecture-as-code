---
name: architecture-archimate
description: Explore, rétro-documente et fait évoluer une architecture ArchiMate à partir des sources du projet. Valide les modèles, rend les vues en SVG, ouvre un aperçu Markdown imprimable en PDF et prépare les transferts Open Exchange vers Archi.
metadata:
  version: "@version@"
---

# Modéliser une architecture ArchiMate

## Identifier les sources du projet

1. Pars de la demande et des consignes du projet, notamment `AGENTS.md`. Repère la documentation d’architecture, ses décisions et la source qu’elle désigne comme faisant autorité.
2. À défaut de lien explicite, cherche les fichiers `.archimate`, les blocs Markdown `archimate` ou `archimate-model` et leurs déclarations de modèles. Suis `archimate.model` ou `architecture.archimate` depuis le document, puis les `$include` depuis chaque fichier qui les déclare.
3. Identifie la source des concepts et relations, celle des vues enregistrées ou calculées et les documents qui les affichent. Si plusieurs modèles restent plausibles, fais préciser le périmètre avant d’en éditer un. Pour un projet sans modèle, applique les conventions du dépôt pour choisir les emplacements du premier modèle et de ses vues.

## Travailler sur le modèle

- **Idéation.** Pars d’un parcours concret. Repère les acteurs, le déclencheur, le résultat et qui en répond. Fais émerger les capacités avant de choisir les composants. Garde les questions ouvertes dans l’espace d’idéation convenu.
- **Rétro-documentation.** Délimite le périmètre. Croise le code, la configuration, les pipelines, l’infrastructure et la documentation. Relie les constats à des sources précises et indique ce qui est observé, déduit ou à confirmer.
- **Évolution.** Lis les éléments et vues en place, conserve leurs identifiants et vérifie si chaque changement concerne l’état observé ou l’architecture cible. Lorsque le projet demande une validation, présente le lot avec ses sources avant de l’appliquer.

Édite les concepts, relations et mises en page dans leur modèle de référence. Pour une vue calculée, édite sa déclaration et conserve ses inclusions. Pour le texte ou le choix des vues affichées, édite le document qui les présente. Si l’édition native n’est pas disponible, décris les changements à apporter dans Archi. Pour un transfert Open Exchange, importe le XML dans un modèle de travail séparé avant d’intégrer les changements au modèle maître, afin de préserver les mises en page.

## Ouvrir les références selon la tâche

- Pour écrire ou modifier des éléments, des relations ou une vue JSON, lis la [spécification ArchiMate](references/docs/specifications/archimate.md). Elle pointe vers le schéma JSON et un modèle exemple.
- Pour suivre un `$include`, combiner vues natives et calculées ou afficher une vue en Markdown, lis le [guide Markdown](references/docs/guides/markdown.md).

## Vérifier et livrer

Utilise la CLI incluse. Résous son chemin depuis le dossier du `SKILL.md` chargé (`AAC_SKILL_DIR` ci-dessous), et les chemins des modèles et documents depuis le projet. Remplace les chemins et l’identifiant d’exemple par ceux découverts. La CLI utilise Node.js.

```sh
node "$AAC_SKILL_DIR/scripts/architecture-cli.js" validate "$MODELE_OU_DOCUMENT" --json
node "$AAC_SKILL_DIR/scripts/architecture-cli.js" render "$DOCUMENT_MARKDOWN" "$ID_DU_BLOC" > "$SORTIE_SVG"
node "$AAC_SKILL_DIR/scripts/architecture-cli.js" export-open-exchange "$MODELE_JSON" > "$SORTIE_XML"
```

Valide les fichiers modifiés et le document qui les assemble. Rends la vue concernée si le changement touche sa construction ou son affichage. Pour un rendu direct depuis un modèle, passe le nom ou l’identifiant de la vue. Réserve l’export XML à un transfert vers Archi et enregistre le modèle importé au format `.archimate`. Indique les contrôles exécutés et les diagnostics pertinents.

## Consulter ou imprimer la documentation

Lance l’aperçu depuis le dossier à parcourir, avec `AAC_SKILL_DIR` défini comme le chemin absolu du dossier de la skill.

```sh
node "$AAC_SKILL_DIR/scripts/architecture-cli.js" preview
```

La commande affiche l’URL locale et ouvre le navigateur. Les diagrammes sont interactifs et le rendu fonctionne hors ligne avec les ressources de la skill. Le bouton **Imprimer** permet d’enregistrer le document ouvert en PDF. `Ctrl+C` arrête la session. Consulte la [spécification de l’aperçu](references/docs/specifications/preview.md) pour les règles de navigation et de pagination.
