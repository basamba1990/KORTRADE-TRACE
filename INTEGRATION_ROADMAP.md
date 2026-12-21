# KORTRADE-TRACE — feuille de route d’intégrations

**Décision :** aucune connexion à un système tiers n’est incluse dans le dépôt. Ajouter une intégration seulement si un besoin validé, une API officiellement documentée, un droit d’accès explicite et des essais techniques réussis sont réunis. Aucun scraping de systèmes restreints et aucun contournement d’accès.

## Portes de validation communes

Avant tout développement, consigner le cas métier, les pays et entités concernés, les champs nécessaires, la source officielle, l’autorité contractuelle, le modèle d’authentification, le coût, les quotas, la disponibilité, les conditions d’usage, la rétention, les transferts de données, la procédure d’incident et le plan de retrait. Examiner le sandbox, les clés de test, les versions et limites de l’API, la vérification des webhooks, les erreurs, l’idempotence, la sécurité des secrets et les preuves d’acceptation du client. Sans documentation ou permission, utiliser une source publique consultée manuellement ou un document fourni par l’utilisateur, en enregistrant la provenance et la date.

| Domaine | Possibilité officielle observée | Priorité proposée | Conditions avant intégration |
|---|---|---|---|
| Registres d’entreprises | e-NINEA permet une consultation par NINEA, RCCM ou raison sociale; CEPICI propose une authentification d’IDU; Ghana ORC fournit une recherche d’informations d’entité; CAC Nigeria propose une recherche de société; OMPIC documente l’ICE.[1] [2] [3] [4] [5] | Haute, d’abord sous forme de lien et de workflow de vérification assistée | Portails de consultation ne valent pas licence API. Demander documentation et accès machine aux organismes, droits de réutilisation, champs et limites. En attendant, vérification manuelle, datée et sourcée. |
| Commerce extérieur / douanes | Le portail sénégalais expose des services en ligne; le GUCE ivoirien est un portail transactionnel pour formalités d’import-export. Ces pages ne prouvent pas qu’une API publique générale d’échange de données soit accordée.[6] [7] | Moyenne, seulement pour un cas sectoriel validé | Obtenir mandat, compte/autorisation, documentation API officielle et autorisation de traitement. Aucun robot de navigation, collecte d’espace restreint ou extraction de dossiers tiers. |
| Données de commerce | UN Comtrade propose une API publique de prévisualisation (500 lignes par réponse sans clé) et des services avec clé; WITS offre statistiques pays, produits, partenaires, tarifs et indicateurs.[8] [9] | Haute pour prototypes de rapport non-personnel | Respecter quotas et licences, conserver source, fréquence, classification, année et révisions. Afficher disponibilité et retards; ne pas présenter une donnée agrégée comme une preuve de société ou d’offre commerciale actuelle. |
| Logistique | DHL publie un catalogue d’APIs de suivi et d’expédition. Son parcours prévoit relation client, demande d’accès, identifiants, test et passage production.[10] | Faible avant besoin de transport confirmé | Choisir transporteur après enquête de livraison, couloir et volume. Vérifier pays, produit, contrat, coût, données d’expédition, identifiants de suivi et webhook avant mise en œuvre. |
| Paiement | Voir le rapport Phase 8.[12] La BCEAO publie une liste datée des APIs Business homologuées PI-SPI dans l’UMOA; l’homologation de la plateforme ou du participant ne prouve pas l’accès de KORTRADE-TRACE à un compte marchand ou une API.[11] | Haute pour une activité payante au Sénégal, mais seulement après KYB et contrat | Maintenir l’abstraction fournisseur. Vérifier la dernière liste officielle, l’éligibilité, les frais, le règlement, les remboursements et les événements signés; obtenir des clés de test et de production auprès du fournisseur. |
| CRM / ERP | Salesforce documente une API REST pour lire et manipuler des enregistrements avec autorisation OAuth et édition/permissions appropriées.[13] | Moyenne, pilotage après demande entreprise explicite | Mapper le minimum de données, définir le système maître, le consentement client, les conflits, suppression et gestion des tokens. Évaluer aussi chaque ERP effectivement demandé avant de choisir un connecteur. |

## Ordre de réalisation

1. **Phase 0 — manuel et lien source.** Enregistrer une entreprise et ses identifiants, une vérification réalisée par un opérateur, la source, la date et le statut. Ne pas recopier plus de données que nécessaire.
2. **Phase 1 — données publiques à faible sensibilité.** Prototyper un seul rapport avec UN Comtrade ou WITS après vérification des termes, quotas, période et critères de qualité.
3. **Phase 2 — une vérification de registre.** Choisir le premier pays réellement demandé, obtenir écrit officiel pour endpoint, compte et droit d’usage; stocker référence minimale et résultat d’audit.
4. **Phase 3 — paiements.** Suivre l’ordre de qualification décrit dans le rapport Phase 8. Production après événements vérifiés, tests de rejeu et rapprochement réussi.
5. **Phase 4 — logistique ou CRM/ERP.** Développer seulement à partir de volume, contrat, support et coût observés.

Chaque intégration doit avoir propriétaire, environnement sandbox, schéma de données, version, secrets dans un gestionnaire sécurisé, scopes minimaux, budget de quotas, surveillance, procédure de panne et date de réévaluation. Les connecteurs doivent pouvoir être désactivés sans effacer le dossier métier ou la piste d’audit.

## Références

[1]: https://e-ninea.ansd.sn/ "Plateforme e-NINEA, ANSD"
[2]: https://cepici.ci/verifier-idu "Authentification de l’IDU, CEPICI"
[3]: http://orc.gov.gh/service-entity-information-search.php "Entity Information Search, Ghana ORC"
[4]: https://www.cac.gov.ng/services/company-search "Company Search, Nigeria CAC"
[5]: https://www.ompic.ma/fr/identifiant-commun-de-lentreprise "Identifiant Commun de l’Entreprise, OMPIC"
[6]: https://www.douanes.sn/ "Direction générale des Douanes du Sénégal"
[7]: https://guce.gouv.ci/ "Guichet Unique du Commerce Extérieur de Côte d’Ivoire"
[8]: https://comtrade.un.org/en/api-docs "UN Comtrade API documentation"
[9]: https://wits.worldbank.org/countrystats.aspx?lang=en "WITS Trade statistics by Country"
[10]: https://developer.dhl.com/getting-started "DHL API Developer Portal getting started"
[11]: https://www.bceao.int/fr/communique-presse/liste-actualisee-des-api-business-pi-spi-homologuees-par-la-bceao-au-15-12-2026 "Liste des APIs Business PI-SPI homologuées, BCEAO, 15 décembre 2026"
[12]: PAYMENT_INTEGRATION_REPORT.md "Rapport Phase 8 sur les prestataires de paiement"
[13]: https://developer.salesforce.com/docs/platform/api-rest/guide/intro-what-is-rest-api.html "Salesforce REST API documentation"
