# Registre de preuves des fonctionnalités

**Référence du dépôt :** `8bd7bebba9a024620978db3590a1c38058f30906`. Les statuts décrivent les preuves dans ce dépôt; une mention en documentation ne vaut pas fonctionnalité implémentée.

| Feature ID | Module | Requirement | Source Files | Test | Evidence | Status | Limitations |
|---|---|---|---|---|---|---|---|
| AUD-001 | Repository | Inventaire du contenu et historique Git | 25 fichiers suivis listés par `git ls-files`; rapports de cet audit | `git ls-files`, `git log`, `git ls-remote` | Arbre du commit audité composé de Markdown; SHA main confirmé au début de l’inspection | `VERIFIED` | Vérification à la date et au commit indiqués; ne prouve pas une copie privée ou déploiement tiers |
| AUD-002 | Frontend | Interface d’inscription et profils entreprise | Aucun fichier source; `CUSTOMER_OPERATIONS.md` décrit un parcours | Aucun test frontend; aucun build | Aucun `.tsx/.jsx/.html/.css` ni manifeste | `NOT_IMPLEMENTED` | Aucune page/route, formulaire ou responsive testable |
| AUD-003 | Backend | API de profil et logique métier | Aucun code serveur; `PILOT_WORKFLOW.md` est un protocole | Aucun endpoint HTTP disponible | Zéro route, entrypoint ou serveur détecté | `NOT_IMPLEMENTED` | Aucun processus métier exécutable |
| AUD-004 | ID | Organisation et vérification d’entreprise | `PILOT_WORKFLOW.md`; `COUNTRY_CONFIGURATION.md` | Aucun test d’inscription ou registry | Modèles et registres décrits seulement | `NOT_IMPLEMENTED` | Pas de DB, API, authentification ou décision réelle de vérification |
| AUD-005 | INTEL | Rapports et intelligence de marché sourcés | `SENEGAL_MARKET_SELECTION.md`; `INTEGRATION_ROADMAP.md` | Aucun test logiciel | Recherches documentaires statiques disponibles | `NOT_IMPLEMENTED` | Aucune ingestion, interface, provenance machine ou permission intégrée |
| AUD-006 | MATCH | Matching explicable acheteur/fournisseur | `PILOT_WORKFLOW.md:17` | Aucun test de règle ou matching | Exigences écrites, aucune fonction | `NOT_IMPLEMENTED` | Pas de données persistantes, critères calculés ou explication produite |
| AUD-007 | DEAL | Opportunité, mandat et introduction autorisée | `PILOT_WORKFLOW.md:18-21`; `BUSINESS_MODEL.md` | Aucun test workflow | Processus cible uniquement | `NOT_IMPLEMENTED` | Pas de statut, consentement, affectation ou historique app |
| AUD-008 | TRACE | Preuves et chronologie commerciale | `PILOT_WORKFLOW.md:20-21`; `PILOT_RISK_REGISTER.md` | Aucun test upload/audit/hash | Règles de traçabilité écrites | `NOT_IMPLEMENTED` | Pas de document stocké, hash, événement, export ou contrôle d’accès |
| AUD-009 | NETWORK | Mandats, territoires, catégories, commissions, litiges | `COUNTRY_CONFIGURATION.md`; `INTERNATIONAL_COMPLIANCE_REGISTER.md` | Aucun test de délégation | Schémas recommandés uniquement | `NOT_IMPLEMENTED` | Pas de réseau de représentants logiciel ni contrat exécuté |
| AUD-010 | Database | Persistance et tenant isolation | Aucun schéma; `SUBSCRIPTION_ARCHITECTURE.md` propose des entités | Aucun test CRUD ou inter-tenant | Aucun provider, migration, policy ou bucket détecté | `NOT_IMPLEMENTED` | Impossible de créer/lire/modifier des données produit |
| AUD-011 | Security | Authentification et permissions serveur | `CUSTOMER_OPERATIONS.md:37-39` (recommandations) | Aucun test auth/RBAC | Aucun code ou déploiement | `NOT_IMPLEMENTED` | Ne pas connecter de données réelles |
| AUD-012 | Payments | Checkout, webhooks et rapprochement | `PAYMENT_INTEGRATION_REPORT.md`; `SUBSCRIPTION_ARCHITECTURE.md` | Aucun test sandbox/webhook | Comparatif documentaire, état explicitement non connecté | `NOT_IMPLEMENTED` | Aucun provider/credential/transaction |
| AUD-013 | Localization | UI en français/anglais | `LOCALIZATION_ARCHITECTURE.md` | Aucun test i18n | Architecture de chaînes documentée | `NOT_IMPLEMENTED` | Aucun frontend/catalogue traduit |
| AUD-014 | API | API KORTRADE-TRACE versionnée | `API_STATUS.md` | Aucun test contract/API | Aucun OpenAPI ou endpoint détecté | `NOT_IMPLEMENTED` | Pas d’URL d’API produit |
| AUD-015 | Tests | Suite automatisée applicative | `TEST_EXECUTION_REPORT.md` | `python3 -m unittest discover -v` | 0 test découvert; code 5; `pytest` absent | `BLOCKED` | Aucun build/test fonctionnel exécutable |
| AUD-016 | Deployment | Build, CI et déploiement vérifiable | `DEPLOYMENT_STATUS.md` | Aucun smoke test; Vercel auth non disponible | Aucun manifeste local; aucun URL; session Vercel sans jeton | `BLOCKED` | État externe inconnu, pas d’affirmation de production |
| AUD-017 | Phase 9 Docs | Livrables documentaires d’expansion multi-pays | `INTERNATIONAL_EXPANSION_STRATEGY.md`; `COUNTRY_CONFIGURATION.md`; `LOCALIZATION_ARCHITECTURE.md`; `INTEGRATION_ROADMAP.md`; `INTERNATIONAL_COMPLIANCE_REGISTER.md` | Revue de citations/références faite à leur commit | Cinq documents présents dans Git | `IMPLEMENTED` | Documents seulement; aucune architecture traduite dans une application |
| AUD-018 | Phase A deliverables | Rapports d’audit réel et lacunes | Douze fichiers de la mission | Contrôles dépôt et revue documentaire | Rapports fondés sur l’inventaire courant | `IMPLEMENTED` | Ne démontrent aucun module produit |

## Valeurs de statut

`PLANNED`, `IN_PROGRESS`, `IMPLEMENTED`, `TESTED`, `VERIFIED`, `BLOCKED`, `NOT_IMPLEMENTED`. Aucun module logiciel n’a `TESTED` ou `VERIFIED`; ces statuts ne sont pas attribués sans exécution et preuve. `IMPLEMENTED` est réservé ici aux livrables documentaires effectivement présents et non aux fonctions produit.
