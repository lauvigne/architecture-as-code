# Work with ArchiMate models and views

## Find the model

Look for `.archimate` files and Markdown blocks named `archimate` or `archimate-model`. Follow model paths declared under `archimate.model` or `architecture.archimate`.

## Edit the model or view

Read the [ArchiMate specification](docs/specifications/archimate.md) for element types, relationships, and native or computed views. It links to the JSON schema and an example model.

For a native `.archimate` model, preserve the saved layouts and describe the changes to make in Archi if native editing is unavailable.

## Transfer a model to Archi

Export the ArchiMate JSON model as Open Exchange XML. Set `AAC_SKILL_DIR` to the absolute path of the directory containing the loaded `SKILL.md`.

```sh
node "$AAC_SKILL_DIR/scripts/architecture-cli.js" export-open-exchange "$JSON_MODEL" > "$XML_OUTPUT"
```

Import the XML into a separate working model in Archi and save it as `.archimate`. Merge the changes into the authoritative model while preserving its saved layouts.
