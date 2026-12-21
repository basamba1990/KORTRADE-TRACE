# KORTRADE-TRACE — architecture de localisation

**État :** conception cible. Aucun frontend ni catalogue de chaînes n’est présent dans le dépôt. L’objectif est une seule application avec des ressources de langue séparées du code, et non une copie par langue ou par pays.

## Langues initiales

Livrer l’interface en anglais (`en`) et français (`fr`). Choisir une locale utilisateur et prévoir une locale de compte/organisation distincte lorsque plusieurs personnes partagent un espace. Les contenus saisis par l’utilisateur conservent leur langue et graphie. Les documents contractuels gardent la version de langue acceptée; la traduction de l’interface ne modifie pas le texte juridique.

Utiliser des identifiants de messages stables tels que `account.status.active`, `invoice.due_date` ou `mandate.scope.title`. Chaque catalogue contient les valeurs traduites, sans dupliquer les routes, composants ou règles métier. Les paramètres variables utilisent un format structuré, avec pluriels, genres ou sélecteurs selon la locale. BCP 47 définit les étiquettes de langue et de variantes; Unicode CLDR fournit des données de formatage et des règles locales.[1] [2]

## Règles de développement

| Domaine | Règle proposée |
|---|---|
| Chaînes d’interface | Référencer des clés, extraire le texte dans des catalogues versionnés, détecter les clés manquantes en intégration continue |
| Langue de repli | Si une traduction manque, utiliser la locale de repli définie et enregistrer la lacune; ne pas afficher une clé de code à l’utilisateur |
| Paramètres | Employer des arguments nommés et un format de messages plurielisé; ne pas concaténer des fragments grammaticaux traduits |
| Dates et heures | Enregistrer les instants techniques en UTC; afficher selon locale et fuseau choisi, avec la zone locale indiquée pour les échéances importantes |
| Nombres et devises | Conserver nombres et montants sans format d’affichage; appliquer séparément la locale, la devise et les règles d’arrondi contractuelles |
| Noms d’entreprises | Conserver la dénomination officielle dans la graphie fournie; ne pas traduire. Ajouter une translittération séparée seulement si utile |
| Recherche | Normalisation Unicode prudente, sans écraser la valeur originale; valider tri et recherche selon scripts et langues supportés |
| Accessibilité | Attributs de langue exacts, annonces d’erreur localisées, prise en charge clavier; contrôler l’ordre de lecture avec les traducteurs |

Unicode CLDR recommande de stocker et transmettre des données indépendantes de la langue puis de les formater pour l’interface locale.[2] Les codes pays proviennent d’un référentiel stable comme ISO 3166, et les fuseaux d’une base maintenue telle que IANA; ne pas coder en dur des offsets UTC ou traduire les valeurs machine.[3] [4]

## Préparation aux langues futures

Le catalogue doit accepter de nouvelles locales sans modifier la logique métier. Lors d’une extension au Maroc, évaluer l’arabe, la direction droite-à-gauche (RTL), la mise en page, les noms locaux et les règles de formatage avant toute activation. Cela ne constitue pas une promesse de prise en charge arabe en Phase 9. Les textes reçus, polices, exports PDF et intégrations devront être testés avec les scripts concernés.

Les noms d’offre, d’entreprise, d’identifiant légal et de devise ne sont pas automatiquement traduits. Pour une chaîne de produit approuvée, garder une clé de référence et un libellé local. Les traductions de messages de conformité, offres et emails sont relues par un locuteur compétent; ne pas traduire automatiquement contrats ou consentements sans validation humaine.

## Tests d’acceptation futurs

Avant chaque sortie, vérifier qu’aucune clé n’est absente, que les variables sont complètes, que les formats de dates/nombres restent valides, que les textes longs ne débordent pas, que les formulaires préservent les caractères accentués, que les erreurs sont localisées et que les filtres de pays ne modifient pas la langue. Tester les changements de locale sur une session et les exports, emails, reçus et parcours de consentement.

Aucun test ne peut actuellement être exécuté sur l’interface KORTRADE-TRACE depuis ce dépôt : aucun frontend ni manifeste applicatif n’y figure.

## Références

[1]: https://www.rfc-editor.org/rfc/bcp/bcp47.txt "BCP 47 Language Tags, RFC Editor"
[2]: https://www.unicode.org/reports/tr35/ "Unicode CLDR and Locale Data Markup Language"
[3]: https://www.iso.org/iso-3166-country-codes.html "ISO 3166 Country Codes"
[4]: https://www.iana.org/time-zones "IANA Time Zone Database"
