# Feuille de route de développement fondée sur l’audit

**État :** aucune étape d’implémentation logicielle n’a commencé. La Phase A est documentée dans les rapports liés à `8bd7beb…`. L’arbre actuel ne contient aucune architecture à conserver; choisir framework, données, identité et hébergement constituerait un changement architectural majeur.

## Ordre de travail

| Phase | But / résultat vérifiable | Statut et porte |
|---|---|---|
| A — vérité dépôt | Inventaire Git, fichiers, tests, config et documents | `VERIFIED` pour les constats de l’audit; rapport produit |
| B — reconstruction | Distinguer architecture réellement présente de modèles de documents | `VERIFIED`: pas de couche applicative; `ACTUAL_TECHNICAL_ARCHITECTURE.md` |
| C — écarts cible | Classer ID/INTEL/MATCH/DEAL/TRACE/NETWORK et besoins transversaux | `VERIFIED`: aucun module logiciel; écart documenté |
| D — risques/priorités | Bloqueurs données, tenant, documents, déploiement et dépendances | `VERIFIED` comme analyse de l’arbre, pas comme test sécurité applicatif |
| E — fondation logicielle | Approuver stack, auth, DB, stockage, hébergement, modèle de coûts/résidence; créer build minimal | `BLOCKED` jusqu’à décision d’architecture explicite |
| F — tranche verticale | Inscription contrôlée, organisation/membres, profil entreprise, documents privés et événements | `PLANNED`; critères de test inter-tenant obligatoires |
| G — métier de base | Qualification ID, catalogues produit, opportunité DEAL, preuve TRACE et matching explicable | `PLANNED`; une fonction à la fois, tests unitaires/intégration/e2e |
| H — sécurité et pilote | Tests d’accès, incident, backup/restore, pilote de données synthétiques puis autorisées | `PLANNED`; pas de données sensibles avant résultat satisfaisant |
| I — déploiement | Preview et production vérifiables, secrets, migrations, monitoring, runbook | `BLOCKED` sans environnement et accès autorisés |
| J — extensions | INTEL avancé, NETWORK et pays suivants, connecteurs paiement/CRM/ERP | `PLANNED` seulement après demande validée et API/permission |

## Prochaine décision exigée

Le dépôt ne précise aucun stack ni fournisseur. Avant la Phase E, l’utilisateur doit approuver un choix portant au minimum sur : (1) architecture gérée par Manus Webdev ou développement dans le dépôt existant, (2) runtime/frontend/backend, (3) base transactionnelle et hébergement/région, (4) fournisseur d’authentification et stockage documentaire, (5) exigences de GitHub/CI et limites de coût. Cette sélection affecte le code, les données, la résidence, l’exploitation et les coûts; elle ne doit pas être faite implicitement.

Aucune API de paiement, intégration externe, IA, scraping ou activation internationale n’est nécessaire pour une première tranche verticale. Reporter ces risques réduit la complexité jusqu’à validation de demande, conformément au principe Phase 9.

## Critères d’acceptation de la première tranche

- Build reproductible depuis checkout propre et instruction versionnée.
- Création organisation/membre avec contrôle d’identité et permission serveur.
- CRUD de profil entreprise persistant; aucune donnée de démonstration présentée comme réelle.
- Deux tenants synthétiques isolés; tests négatifs d’accès croisé.
- Téléversement privé avec ACL, provenance, statut de vérification et logs sûrs.
- Introduction commerciale liée au consentement des deux parties et à un événement daté.
- Tests automatiques exécutés et enregistrés; aucune conclusion sur production sans déploiement observé.
