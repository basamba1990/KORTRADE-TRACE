# Statut de déploiement — KORTRADE-TRACE

**État au commit audité `8bd7beb…` : `NOT_IMPLEMENTED` dans le dépôt; déploiement externe `BLOCKED / NON VÉRIFIÉ`.**

## Preuves locales

- Aucun `vercel.json`, `.vercel/`, workflow `.github/workflows/`, Dockerfile, docker-compose, `render.yaml`, `fly.toml`, manifeste de build ou config d’hébergement n’est suivi.
- Aucun manifeste applicatif et aucun environnement `dev`, `preview` ou `production` ne sont définis.
- Aucune URL applicative ou API health n’est fournie dans les documents.
- Aucun build ou déploiement ne peut être lancé depuis ce dépôt; aucune DB, variable d’environnement ou secret runtime n’est déclaré.

## Vérification distante

Le connecteur Vercel a été tenté en lecture seule pour rechercher un projet ou un déploiement. Le statut d’autorisation est resté `waiting` et aucun jeton n’était stocké; les outils Vercel n’ont donc pas pu être interrogés. Aucune URL de production ou preview n’a été communiquée. Il est impossible de conclure si un déploiement externe existe ou non. Le push GitHub de code documentaire n’est pas un déploiement de l’application.

## État des contrôles d’exploitation

| Contrôle | Résultat |
|---|---|
| Build et commande de build | Non définis / non exécutables |
| Variables d’environnement | Aucune config déclarée; aucun fichier env suivi |
| Auth et DB de production | Non configurées dans le dépôt |
| CI/CD | Aucun pipeline détecté |
| Santé / monitoring / alertes | Aucun endpoint ou fournisseur observable |
| sauvegardes et restauration | Aucune procédure ou exécution enregistrée |
| Déploiement preview/production | Non vérifiable et non prouvable |

## Condition pour reprendre

Après approbation du socle applicatif et choix du fournisseur : configurer environnements isolés, secrets externes au code, build reproductible, migrations contrôlées, smoke tests, health check, journaux et procédure de retour arrière. Une mise en service réelle nécessite aussi tests de sécurité, isolation tenant, backup/restore et conformité pays. Ne pas annoncer le produit déployé tant que l’URL, le SHA, le statut du fournisseur et les parcours de santé n’ont pas été observés.
