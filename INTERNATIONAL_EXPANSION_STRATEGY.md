# KORTRADE-TRACE — stratégie d’expansion internationale

**Décision :** ne pas activer tous les pays. Valider le pilote sénégalais, puis tester la Côte d’Ivoire comme première extension uniquement après preuves de demande, conformité et support opérationnel. Ghana, Maroc, Nigeria et d’autres pays restent en analyse. Le dépôt examiné ne contient pas l’application; cette stratégie ne certifie donc aucune capacité internationale déjà disponible.

## Comparaison initiale des marchés

Les chiffres ci-dessous sont des repères de taille macroéconomique, pas des indicateurs de demande pour KORTRADE-TRACE. Les données World Bank portent sur la même année (2024). Le PIB en dollars courants est sensible aux taux de change et ne mesure pas le nombre d’acheteurs B2B adressables.[1] [2]

| Marché | Population 2024 | PIB courant 2024 | Configuration commerciale indicative | Décision de séquençage |
|---|---:|---:|---|---|
| Sénégal | 18,5 M | 37,5 Md USD | Base actuelle envisagée; français et XOF | Garder comme marché pilote; aucune expansion logicielle tant que le produit et la demande ne sont pas validés |
| Côte d’Ivoire | 31,9 M | 87,1 Md USD | Français; membre de l’UMOA et monnaie commune XOF avec le Sénégal; identifiant IDU et registre locaux distincts | Premier marché candidat après validation au Sénégal; pilote limité à un secteur et une ville à choisir selon entretiens |
| Ghana | 34,4 M | 83,3 Md USD | Anglais; cedi ghanéen; registre ORC et régime de protection des données qui exige des démarches spécifiques | Candidat conditionnel si les prospects demandent des opérations anglophones |
| Maroc | 38,1 M | 162,4 Md USD | Arabe/français dans les opérations; dirham; ICE, RCC et IF; règles CNDP distinctes de l’Afrique de l’Ouest | Phase ultérieure; nouvelle devise, localisation, transferts et support bilingue/écriture arabe à préparer |
| Nigeria | 232,7 M | 252,3 Md USD | Anglais; naira; registre CAC et régime NDPA; échelle démographique la plus forte du groupe | Ne pas prioriser sur la seule taille; investissement opérationnel et conformité proportionnels à établir |
| Bénin / Togo | — | — | Membres de l’UMOA partageant la monnaie commune, avec registres, formalités et lois propres | Options régionales ultérieures après le test ivoirien; aucun démarrage automatique |

La BCEAO confirme que le Sénégal, la Côte d’Ivoire, le Bénin et le Togo appartiennent à l’UMOA et utilisent la même unité monétaire émise par la BCEAO.[3] Cette proximité réduit certaines différences de devise et de politique monétaire. Elle ne remplace pas les vérifications de société, de données, de contrats, de fiscalité ou de règlement par pays.

La comparaison des exportations, importations et partenaires devra être faite par secteur à partir de sources de commerce comparables. WITS expose ces séries et indicateurs par pays; UN Comtrade propose une API publique de prévisualisation limitée à 500 lignes sans clé, ainsi que des services authentifiés pour d’autres usages.[4] [5] Aucune filière ni demande locale n’est présumée ici.

## Jalons de décision

**Jalon 0 — présence actuelle.** Documenter la proposition, le secteur et les problèmes utilisateurs au Sénégal. Les entretiens, partenaires, ventes et preuves de paiement doivent être réels et autorisés. La stratégie pilote antérieure recommande déjà de tester un segment au Sénégal sans prétendre à un pilote logiciel opérationnel.

**Jalon 1 — Sénégal contrôlé.** Avant une opération réelle, restaurer ou construire l’application, les contrôles de tenant, l’audit, les workflows commerciaux et l’environnement de support. Vérifier les exigences juridiques et les paiements Phase 8. Mesurer demandes, service rendu, conversion et coûts, séparément pour les faits et hypothèses.

**Jalon 2 — Côte d’Ivoire limitée.** Démarrer uniquement si plusieurs prospects identifiés demandent ce marché, si un représentant ou partenaire qualifié est mandaté et si la configuration IDU, les documents, les données, les paiements, la langue de service et les contrats sont validés. Tester un périmètre précis, puis comparer les coûts et résultats au Sénégal.

**Jalon 3 — marchés suivants.** Ouvrir Ghana, Maroc, Nigeria, Bénin ou Togo au cas par cas. Exiger un sponsor métier identifié, preuve de besoin local, examen juridique signé, capacité de vérification locale, support de langue/devise, solution de règlement et responsable de pays.

Un pays conserve le statut `PLANNED` jusqu’à l’approbation. Les états proposés sont `PLANNED`, `CONFIGURED`, `PILOT_APPROVED`, `ACTIVE`, `SUSPENDED`. L’activation exige une décision humaine consignée, jamais la simple sélection d’un pays dans une liste.

## Seuils de passage à spécifier avant test

Définir avant chaque pilote les profils interrogés, engagements souhaités, livrables, période, responsable, coûts et critères d’arrêt. Les critères de passage peuvent inclure des demandes vérifiées provenant de plusieurs organisations indépendantes, une chaîne de vérification locale, un premier mandat conforme et un plan de support. Les quantités ne sont pas fixées faute de données de conversion. Ne pas présenter des indicateurs macroéconomiques comme validation de produit.

## Références

[1]: https://api.worldbank.org/v2/country/SEN;CIV;GHA;MAR;NGA/indicator/NY.GDP.MKTP.CD?format=json&date=2024:2025&per_page=100 "World Bank API GDP current US dollars by country"
[2]: https://api.worldbank.org/v2/country/SEN;CIV;GHA;MAR;NGA/indicator/SP.POP.TOTL?format=json&date=2024:2025&per_page=100 "World Bank API population by country"
[3]: https://www.bceao.int/fr/content/presentation-de-lumoa "Présentation de l’UMOA, BCEAO"
[4]: https://wits.worldbank.org/countrystats.aspx?lang=en "Trade statistics by country, World Bank WITS"
[5]: https://comtrade.un.org/en/api-docs "UN Comtrade API documentation"
