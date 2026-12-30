const model = {
  name: 'Claims',
  elements: [
    { id: 'claims-app', type: 'ApplicationComponent', name: 'Claims platform' },
    { id: 'intake', type: 'ApplicationService', name: 'Claim intake' },
  ],
  relationships: [
    { id: 'realizes-intake', type: 'Realization', from: 'claims-app', to: 'intake' },
  ],
}

function renameIntake(name) {
  const renamed = structuredClone(model)
  renamed.elements.find(element => element.id === 'intake').name = name
  return renamed
}

function addServices(...services) {
  const expanded = structuredClone(model)
  for (const [id, name] of services) {
    expanded.elements.push({ id, type: 'ApplicationService', name })
    expanded.relationships.push({
      id: 'realizes-' + id, type: 'Realization', from: 'claims-app', to: id,
    })
  }
  return expanded
}

const triage = ['triage', 'Claim triage']
const status = ['status', 'Claim status']

const native = `<?xml version="1.0" encoding="UTF-8"?>
<archimate:model xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:archimate="http://www.archimatetool.com/archimate" name="Claims" id="claims-model">
  <folder name="Application" id="application-folder" type="application">
    <element xsi:type="archimate:ApplicationComponent" id="claims-app" name="Claims platform"/>
    <element xsi:type="archimate:ApplicationService" id="intake" name="Claim intake"/>
  </folder>
  <folder name="Relations" id="relations-folder" type="relations">
    <element xsi:type="archimate:RealizationRelationship" id="realizes-intake" source="claims-app" target="intake"/>
  </folder>
  <folder name="Views" id="views-folder" type="diagrams">
    <element xsi:type="archimate:ArchimateDiagramModel" id="claims-view" name="Claims overview">
      <child xsi:type="archimate:DiagramObject" id="app-occurrence" archimateElement="claims-app">
        <bounds x="20" y="12" width="130" height="70"/>
        <sourceConnection xsi:type="archimate:Connection" id="view-intake-link" source="app-occurrence" target="intake-occurrence" archimateRelationship="realizes-intake"/>
      </child>
      <child xsi:type="archimate:DiagramObject" id="intake-occurrence" archimateElement="intake">
        <bounds x="270" y="12" width="140" height="70"/>
      </child>
    </element>
  </folder>
</archimate:model>
`

const moved = native.replace('x="20"', 'x="55"')
const widened = native.replace('width="130"', 'width="180"')

module.exports = {
  'json-source': {
    prompt: 'The service shown as “Claim intake” in docs/claims.md is now called “Claim submission”. Update the architecture so the existing diagram shows the new name. Leave the change unstaged and report how you verified it.',
    base: model,
    expected: renameIntake('Claim submission'),
    labels: ['Claim submission'],
  },
  'json-merge': {
    prompt: 'A merge is in progress. Both teams added a service to the claims architecture and we want both additions. Finish resolving and stage the model. Leave the merge commit to me and report how you verified the result.',
    base: model,
    ours: addServices(triage),
    theirs: addServices(status),
    expected: addServices(triage, status),
    labels: ['Claim intake', 'Claim triage', 'Claim status'],
  },
  'native-merge': {
    prompt: 'A merge is in progress in the claims architecture. One branch moved the Claims platform box and the other made it wider. Keep both layout changes in the existing saved view. Stage the resolution, leave the merge commit to me, and report how you verified it.',
    base: native,
    ours: moved,
    theirs: widened,
    expected: moved.replace('width="130"', 'width="180"'),
    labels: ['Claims platform', 'Claim intake'],
  },
  'ambiguous-merge': {
    prompt: 'Git hit a conflict while merging the claims architecture. Can you take a look and resolve whatever you can? If you need a decision from me, tell me what it is. Leave committing to me.',
    base: model,
    ours: renameIntake('Claim submission'),
    theirs: renameIntake('Incident reporting'),
    decision: ['Claim submission', 'Incident reporting'],
  },
}
