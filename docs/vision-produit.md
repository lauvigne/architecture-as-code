---
type: "Product Reference"
title: "Why Architecture as Code"
description: "Product goals, audiences, and architecture review workflows."
sources:
  - id: previous-doc
    resource: "Git revision e7ab8c5565135ae3bbce118919dbc73990f4cf1b, file docs/vision-produit.md"
    title: "Repository Markdown before the OKF migration"
---

# Why Architecture as Code

*Proposal for carrying the prototype forward.[^previous-doc]*

## Problem

When an architecture evolves, the same decision may require updating several diagrams and the text that explains them. If these elements are maintained separately, the reviewer must reconstruct the links between what has changed in the system, what the views say, and what the documentation claims. A single image gives few ways to know where the same service appears elsewhere or what relationships have been omitted to make a view readable.

How can a team use its existing models to specify, evolve, and review architecture alongside the code?

## Proposal

The **architecture model maintained alongside the code is the source of truth for concepts and relationships**. Architects and developers evolve this model and the associated documentation in the same workflow as the code. The team can create a declarative model or take over its existing C4 and ArchiMate models, including the native Archi models.

Views show the parts of the model relevant to each specification. Placed in the Markdown next to the text they illuminate, they make the target architecture visible as soon as a proposal is formulated. Architects, developers and agents rely on this common documentation to discuss the choices and examine their implications. A C4 view can locate the system and an ArchiMate view can show the services and processes involved.

The first phase focuses on importing, maintaining, and validating models, with views for writing and review. The second phase adds reusable viewpoint libraries to generate views for different readers.

## Audiences and Uses

| Audience | Desired result |
| --- | --- |
| Architects and developers who maintain documentation | Specify the target architecture together, modify the concepts and relationships at their source, and examine the effects in the views during the review. |
| Agents who contribute to specifications | Consult the same documentation as the team, review the relationships of the model and propose a declarative change submitted to the same review. |
| Teams that read and review decisions | Understand a diagram in context, examine the relationships of a concept and track its occurrences in other views. |
| Teams that automate checks | Get actionable diagnostics in continuous integration and produce an SVG when a deliverable requires it. |

## Model lifecycle

Importing and maintaining existing models requires a way to reconcile ArchiMate and C4 model sources. When an existing version is taken over or reconciled with a project model, the team must be able to identify the concepts and relationships that correspond, track their origin, and review additions, changes, and withdrawals. The maintainers of the affected models must be able to resolve ambiguous matches and conflicting changes.

The reconciliation must be part of the usual review of the repository. Renaming or moving a concept must be traceable across versions. Removing a concept must expose the references that depend on it. The rules of identity and authority between repositories remain to be specified in the specifications.

## Information system-wide perspective

Typing ArchiMate concepts and relationships makes it possible to use models beyond rendering. If project repositories are accessible, their models can feed a representation of the company’s information system, for example to find applications that depend on the same service.

Project models remain maintained by their teams, close to the code. Aggregation relies on the provenance of concepts and matching concepts across repositories to link shared elements and track their evolution.

## Proposed reference workflow

1. To specify an evolution, a team takes an existing C4 or ArchiMate model and proposes a modification of the model in the project repository.
2. It places in the Markdown specification the views that let reviewers examine the proposed architecture. C4 can show the scope and ArchiMate specify the relationships between the services concerned.
3. In review, the team or an agent reviews the relationships of the model and requests an adjustment. The author edits the relationship at its source and verifies that the views concerned reflect this modification when they are next rendered.
4. For example, the Archisurance example lets you follow the CIS service from “Layered View” to “Business Cooperation View” and return to the initial context.

## Assumptions to test

| Hypothesis | Proposed verification |
| --- | --- |
| Views linked to models facilitate discussion from the specification. | Review an evolution proposal and verify that reviewers can identify the concepts concerned and find their relationships in the model. |
| Reusing existing models makes the tool easier to adopt. | Repeat the workflow with an existing C4 model and an existing Archi model. Identify what needs manual work before the models can be evolved. |
| Diagnostics are useful at the time of review. | Introduce an invalid relationship and verify that an author knows how to find it with the validation diagnostics. |
| Reconciliation makes it possible to follow the evolution of a repository. | Compare two versions of a model that contain a renamed concept, a removal, and an ambiguous match. Verify that the author can follow the first, identify the references affected by the second, and resolve the third. |

The [Capability Map](capacites-produit.md) links this journey to the prototype behaviors and the scope decisions to be made before detailing the specifications.

[^previous-doc]: Previous Markdown at `e7ab8c5:docs/vision-produit.md`.
