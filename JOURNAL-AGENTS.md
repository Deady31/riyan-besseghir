# Journal des agents — riyan-besseghir

Journal partagé entre Deady, Claude Code et Antigravity, mis en place le 18/12/2026 à la demande de Riyan. GitHub est la source de vérité unique : tout travail non poussé n'existe pas pour les autres agents.

Chaque agent lit ce journal et les 10 derniers commits de toutes les branches actives avant de commencer une session, travaille sur une branche `agent/<nom>/<sujet>` (jamais directement sur `main` sans le go de Riyan), puis ajoute une entrée en haut de ce journal et pousse sa branche avant de terminer, même si le travail est inachevé. Aucun secret, clé API ou mot de passe dans ce journal, le code ou les commits. Toute décision qui appartient à Riyan va dans « En attente », pas dans un choix silencieux.

Format d'entrée :

```markdown
## AAAA-MM-JJ HHhMM — Nom de l'agent, machine
- Branche : agent/<nom>/<sujet>
- Fait : ce qui a été fait
- Preuve : commit, capture, build, page qui répond
- En attente : blocages et décisions pour Riyan
- Prochaine étape suggérée : la suite logique
```

## 2026-12-18 — Deady, mise en place du journal
- Branche : agent/deady/journal-agents
- Fait : création de ce journal et ajout des règles « Journal des agents » dans `CLAUDE.md` et `AGENTS.md`, sans modifier le code applicatif ni toucher à `main`.
- État connu du repo : portfolio en ligne déployé par Vercel depuis `main`, dernier commit le 08/12/2026 (fiche Kit Vibecoding Pro, 42 projets) ; nombreuses branches `vNN-...` historiques.
- En attente : merge de cette branche journal par Riyan ; aucune mise en prod sans son OK explicite, règle déjà dans `CLAUDE.md`.
- Prochaine étape suggérée : journaliser toute future session avant de demander la mise en prod.
