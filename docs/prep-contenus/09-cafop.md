# Lot 09 — CAFOP (quatre concours)

Date de consultation et de validation : 22 novembre 2026.

## Enrichissement CAFOP-ENRICH-2026-12 — 2 décembre 2026

Le lot comprend six modules créés en décembre et la version révisée de `CAFOP-PROF-INCLUSION`, qui existait sous forme de brouillon local. Tous portent `provenanceLot: 'CAFOP-ENRICH-2026-12'`. Les exercices et mini-questions du lot reposent sur des textes, données et cas créés pour l’entraînement. Leur champ `source.type` vaut `original` et `inspireDe` indique le programme, le texte ou le dossier de référence.

### Avant et après

« Avant le lot » désigne le pack Git `HEAD`. « Avec le brouillon » désigne le pack présent au démarrage de cette intervention, qui incluait déjà INCLUSION avec 14 exercices. Les lignes « modules propres CAFOP » comptent chaque code `CAFOP-*` une seule fois et excluent les quatre modules partagés.

| Indicateur | Avant le lot | Avec le brouillon | Après |
|---|---:|---:|---:|
| Modules propres CAFOP | 26 | 27 | 33 |
| Leçons des modules propres CAFOP | 224 | 232 | 280 |
| Mini-questions des modules propres CAFOP | 224 | 232 | 280 |
| Exercices notés des modules propres CAFOP | 377 | 391 | 491 |
| Exercices de niveau 3 des modules propres CAFOP | 89 | 93 | 126 |
| Modules de la bibliothèque entière | 65 | 66 | 72 |
| Leçons de la bibliothèque entière | 616 | 624 | 672 |
| Exercices notés de la bibliothèque entière | 947 | 961 | 1 061 |
| Programmes de la bibliothèque entière | 12 | 12 | 12 |

| Programme | Modules rattachés avant le lot | Après le lot | Répartition finale par matière |
|---|---:|---:|---|
| `CAFOP-IA` | 25 | 29 | Français 8, mathématiques 9, culture générale 11, psychotechnique 1 |
| `CAFOP-RECRUT` | 20 | 24 | Français 6, mathématiques 7, culture générale 11 |
| `CAFOP-IO` | 23 | 27 | Français 8, mathématiques 9, culture générale 10 |
| `CAFOP-PROF` | 6 | 9 | Psychopédagogie 5, ECM et Fonction publique 4 |

| Module | Matière | Programmes | Leçons | Exercices (N1/N2/N3) |
|---|---|---|---:|---:|
| `CAFOP-FR-IMPLICITE` — Lire l’implicite et restituer le sens | Français | IA, RECRUT, IO | 8 | 16 (5/6/5) |
| `CAFOP-MATH-PATRONS` — Patrons, surfaces et troncs de solides | Mathématiques | IA, RECRUT, IO | 8 | 16 (5/6/5) |
| `CAFOP-CG-PATRIMOINE` — Patrimoines ivoiriens | Culture générale | IA, RECRUT, IO | 8 | 16 (5/6/5) |
| `CAFOP-CG-OPTIQUE` — Lumière, ombres et images | Culture générale | IA, RECRUT, IO | 8 | 16 (5/6/5) |
| `CAFOP-PROF-METACOGNITION` — Métacognition et autorégulation des apprentissages | Psychopédagogie | PROF | 8 | 16 (5/6/5) |
| `CAFOP-PROF-CARRIERE` — Carrière et cessation de fonctions | ECM et Fonction publique | PROF | 8 | 16 (5/6/5) |
| `CAFOP-PROF-INCLUSION` — Éducation inclusive, protection et partenariat (révision) | Psychopédagogie | PROF | 8 | 18 (5/6/7) |

INCLUSION conserve L1–L8 et E01–E14 et ajoute E15–E18. Ses huit mini-questions et ses douze QCM notés mettent en concurrence des décisions rencontrées en classe, comme le rattrapage, le tutorat fixe ou la médiation avant transmission. Les bonnes réponses occupent les positions 0, 1 et 2 respectivement 7, 7 et 6 fois. Dans les 20 QCM, une autre option est plus longue que la bonne réponse. Les cas E11–E17 proposent un texte de situation et trois questions au brouillon sur les faits, le principe et la décision argumentée. E18 entraîne la rédaction d’une trace d’incident transmissible.

### Couverture et lacunes par programme

L’inventaire ci-dessous reprend les listes du pack Git et le brouillon INCLUSION dans la matière de PROF. Le catalogue des titres qui suit donne les leçons de chaque module cité. Une lacune indique l’absence d’un traitement propre dans le parcours, y compris lorsqu’une notion voisine sert déjà d’exemple. Les rubriques de culture générale et de psychopédagogie ont une portée large. Les angles retenus sont des extensions pédagogiques de ces rubriques.

| Programme et matière | Modules existants dans le parcours | Lacunes repérées et réponse du lot |
|---|---|---|
| IA · Français | `CAFOP-FR-ORTHO`, `CAFOP-FR-CONJ`, `CAFOP-FR-GRAM`, `CAFOP-FR-VOCAB`, `CAFOP-FR-TEXTE`, `CAFOP-FR-ESSAI`, `CAFOP-FR-SUJETS` | Le barème 5/3/6/6 couvre compréhension, vocabulaire, structure et syntaxe, essai. L’inférence à plusieurs indices, le présupposé, la référence ambiguë et la portée d’une affirmation étaient peu travaillés ensemble. `IMPLICITE` les relie aux quatre gestes de l’épreuve. |
| RECRUT · Français | `CAFOP-FR-ORTHO`, `CAFOP-FR-CONJ`, `CAFOP-FR-TEXTE`, `CAFOP-FR-ESSAI`, `CAFOP-FR-SUJETS` | `IMPLICITE` apporte cette même analyse fine du sens. Les leçons spécialisées de `CAFOP-FR-GRAM` et `CAFOP-FR-VOCAB` sont accessibles dans d’autres parcours et absentes de cette liste. |
| IO · Français | `CAFOP-FR-ORTHO`, `CAFOP-FR-CONJ`, `CAFOP-FR-GRAM`, `CAFOP-FR-VOCAB`, `CAFOP-FR-TEXTE`, `CAFOP-FR-ESSAI`, `FR-RESUME` | Pour l’épreuve de 2 h, coef. 4, `FR-RESUME` couvre réduction et reformulation. `IMPLICITE` entraîne la lecture en amont et la conservation de l’attribution, de la réserve et des quantificateurs dans la phrase condensée. |
| IA · Mathématiques | `CAFOP-MATH-NOMBRES`, `CAFOP-MATH-ALGEBRE`, `CAFOP-MATH-GEOMETRIE`, `CAFOP-MATH-ARITH`, `CAFOP-MATH-PROP`, `CAFOP-MATH-MESURES`, `CAFOP-MATH-PROBLEMES`, `CAFOP-MATH-SUJETS` | Le QCM et les exercices de 3ᵉ couvrent déjà calcul, algèbre, statistiques et géométrie. Les patrons et aires latérales, la génératrice et la grandeur du solide restant après section méritaient un traitement propre. `PATRONS` couvre ces points. |
| RECRUT · Mathématiques | `CAFOP-MATH-NOMBRES`, `CAFOP-MATH-ALGEBRE`, `CAFOP-MATH-GEOMETRIE`, `CAFOP-MATH-PROP`, `CAFOP-MATH-PROBLEMES`, `CAFOP-MATH-SUJETS` | `PATRONS` renforce les solides. Les progressions complètes sur la divisibilité et les mesures figurent dans `CAFOP-MATH-ARITH` et `CAFOP-MATH-MESURES`, absents de cette liste. |
| IO · Mathématiques | `CAFOP-MATH-NOMBRES`, `CAFOP-MATH-ARITH`, `CAFOP-MATH-PROP`, `CAFOP-MATH-ALGEBRE`, `CAFOP-MATH-GEOMETRIE`, `CAFOP-MATH-MESURES`, `CAFOP-MATH-PROBLEMES`, `CAFOP-MATH-SUJETS` | `PATRONS` comble la même lacune sur les solides. Les étapes à rédiger au brouillon entraînent le calcul justifié, adapté aux anciens sujets IO. |
| IA et RECRUT · Culture générale | `CAFOP-CG-IA`, `CG-INSTIT`, `CAFOP-CG-EDHC`, `EDU-SEI`, `CAFOP-CG-CI`, `CAFOP-CG-MONDE`, `CAFOP-CG-PAYS`, `CAFOP-CG-SCIENCES`, `CAFOP-CG-LETTRES` | Les rubriques arts-culture-sport, littérature, histoire, géographie, sciences et EDHC ont des points d’entrée. Il manquait la lecture d’un dossier patrimonial (bien inscrit, milieu, pratique et transmission) et une progression d’optique (propagation, ombres, filtres, lentilles). Le lot ajoute `PATRIMOINE` et `OPTIQUE`. |
| IO · Culture générale | `CAFOP-CG-CI`, `CAFOP-CG-MONDE`, `CAFOP-CG-PAYS`, `CAFOP-CG-SCIENCES`, `CAFOP-CG-LETTRES`, `CG-INSTIT`, `CAFOP-CG-EDHC`, `EDU-SEI` | `PATRIMOINE` et `OPTIQUE` prolongent les rubriques historiques d’arts, sciences et géographie. L’entraînement aux sujets récents propre à IA figure dans `CAFOP-CG-IA`. |
| IA · Test psychotechnique | `CAFOP-PSYCHOTECH` | Le format, l’échelle, le rythme et la feuille de réponses sont déjà traités. La couverture thématique du questionnaire ne peut être établie à partir du seul mode d’emploi. Aucun contenu psychotechnique ajouté au lot. |
| PROF · Psychopédagogie | `ENS-EDU-PSYCHOPEDA`, `CAFOP-PROF-PSYCHO`, `CAFOP-PROF-DIDACTIQUE`, `CAFOP-PROF-INCLUSION` (brouillon) | Les théories, le développement, l’aide et l’évaluation sont abordés et le format historique est un texte avec trois questions en 3 h. Il manquait une progression centrée sur les décisions de l’élève avant, pendant et après la tâche, apportée par `METACOGNITION`. INCLUSION approfondit la justification d’une décision de protection ou d’accessibilité en contexte. |
| PROF · ECM et Fonction publique | `CG-INSTIT`, `EDU-SEI`, `CAFOP-PROF-FONCPUB` | Les institutions, l’école, l’entrée dans la fonction publique, les positions et la discipline sont couvertes. Les décisions liées à l’évaluation statutaire, aux avancements, à la promotion et à la cessation de fonctions méritaient une progression. `CARRIERE` les traite par des questions de cours et des cas fondés sur la loi n° 2023-892. |

### Non-redondance notion par notion

| Module | Notion travaillée | Notion voisine repérée | Apport du lot |
|---|---|---|---|
| IMPLICITE | Inférence | Idée générale et citation dans `FR-TEXTE` | Croiser plusieurs indices, hiérarchiser les hypothèses et limiter la conclusion. |
| IMPLICITE | Présupposé lexical | Synonymie et sens contextuel dans `FR-VOCAB` | Déduire un état antérieur d’un verbe comme « reprendre ». |
| IMPLICITE | Référents et ambiguïtés | Pronom relatif dans `FR-GRAM` et reprises ponctuelles dans `FR-CONJ` | Suivre la chaîne référentielle et lever une ambiguïté sans déplacer la relation de temps. |
| IMPLICITE | Attribution et certitude | Discours rapporté dans `FR-CONJ` | Distinguer l’auteur, le témoin et l’hypothèse. Garder le degré de certitude. |
| IMPLICITE | Portée | Types de propositions dans `FR-GRAM` | Distinguer « pas tous », « aucun » et « seuls », puis déduire seulement ce qui est garanti. |
| IMPLICITE | Restitution et essai | Résumé complet dans `FR-RESUME`, plan d’essai dans `FR-ESSAI` | Préserver les limites du constat dans le résumé et mesurer la portée d’un exemple dans l’essai. |
| PATRONS | Hauteur et génératrice | Pythagore dans `MATH-MESURES` | Construire dans le cône le triangle qui distingue rayon, hauteur et génératrice. |
| PATRONS | Arc et angle du secteur | Cercles, angles et volumes dans `MATH-GEOMETRIE` | Faire coïncider l’arc du développement et le bord de la base. |
| PATRONS | Aire du secteur et du cône | Aire d’un disque dans `MATH-MESURES` | Compter les pièces du patron et calculer aire latérale puis aire totale. |
| PATRONS | Patron de pyramide régulière | Volumes dans `MATH-MESURES` et `MATH-GEOMETRIE` | Déterminer la hauteur d’une face puis calculer la surface de carton. |
| PATRONS | Aires et volumes de troncs | Coefficient et volume de la pointe dans `MATH-SUJETS` | Calculer le manteau ou le volume conservé après une coupe parallèle. |
| PATRIMOINE | Listes patrimoniales | UNESCO et sites cités dans `CG-MONDE` et `CG-CI` | Distinguer catégories culturelle, naturelle et immatérielle et préciser ce que l’inscription vise. |
| PATRIMOINE | Ensembles bâtis | Capitales coloniales dans `CG-CI` | Lire le plan de Grand-Bassam, la place du village N’zima et les indices du bien architectural en série. |
| PATRIMOINE | Milieux des biens naturels | Comoé, Taï et Nimba déjà nommés dans `CG-CI` | Comparer les milieux à partir de leurs indices distinctifs tirés des dossiers. |
| PATRIMOINE | Pratiques transmises | Instruments et arts plastiques dans `CG-LETTRES` | Relier masque, costume et danse du Zaouli, prestation du Gbofe et apprentissage du tissage à leurs modes de transmission. |
| OPTIQUE | Émission et propagation | Circuit électrique et photosynthèse dans `CG-SCIENCES` | Modéliser le trajet entre source, objet diffusant et observateur. |
| OPTIQUE | Ombres et pénombre | Différences jour/nuit dans `CG-CI` | Exploiter la géométrie source–obstacle–écran dans un montage. |
| OPTIQUE | Phases et éclipses | Mouvements de la Terre dans `CG-CI` | Interpréter la fraction éclairée visible et l’alignement des trois astres. |
| OPTIQUE | Dispersion et filtre | Mélanges de couleurs en arts plastiques dans `CG-LETTRES` | Suivre les composantes d’un faisceau après un prisme ou un filtre. |
| OPTIQUE | Image réelle et mise au point | Cinéma et arts dans `CG-LETTRES` | Expliquer le foyer, l’image renversée et la recherche du plan image. |
| MÉTACOGNITION | Action et régulation | Théories de l’apprentissage dans `PROF-PSYCHO` | Repérer une action par laquelle l’élève contrôle sa propre stratégie. |
| MÉTACOGNITION | Planifier | Préparation de séance dans `PROF-DIDACTIQUE` | Choisir une stratégie du point de vue de l’élève selon le but de sa tâche. |
| MÉTACOGNITION | Contrôle et demande d’aide | Remédiation et étayage dans `ENS-EDU-PSYCHOPEDA` | Installer une vérification pendant le travail et apprendre à localiser un blocage avant de demander un indice. |
| MÉTACOGNITION | Autoévaluation et réemploi | Évaluation pédagogique et transfert dans `PROF-PSYCHO` | Comparer impression et preuve, puis définir les conditions de réutilisation d’une stratégie. |
| MÉTACOGNITION | Pensée à voix haute | Étayage et retrait de l’aide dans `ENS-EDU-PSYCHOPEDA` | Modéliser à voix haute le déclencheur d’un contrôle et observer sa reprise spontanée par l’élève. |
| CARRIÈRE | Évaluation statutaire | Bilan pédagogique dans `PROF-DIDACTIQUE` et droits dans `PROF-FONCPUB` | Appliquer les règles d’évaluation annuelle et de notification de l’agent. |
| CARRIÈRE | Avancement | Droits liés à la position dans `PROF-FONCPUB` | Distinguer échelon, classe, critères respectifs et effets des notes sous le seuil. |
| CARRIÈRE | Formation continue | Droit mentionné dans `PROF-FONCPUB` | Identifier les formes de perfectionnement et l’obligation envers le fonctionnaire en activité. |
| CARRIÈRE | Promotion | Promotion et mobilité évoquées dans `PROF-FONCPUB` | Qualifier un changement de grade et examiner l’effet conditionnel d’un diplôme ou d’une attestation. |
| CARRIÈRE | Cessation définitive | Révocation parmi les sanctions dans `PROF-FONCPUB` | Distinguer démission, licenciement administratif et révocation. Identifier les avis selon le motif. |
| CARRIÈRE | Retraite et pension | Droits maintenus ou suspendus suivant la position dans `PROF-FONCPUB` | Qualifier retraite d’office, départ anticipé, maintien dérogatoire et situation de cumul. |
| INCLUSION | Droit à la participation | Droit à l’école dans `CG-EDHC` | Préserver l’objectif scolaire et la dignité dans une activité commune. |
| INCLUSION | Obstacles | Suivi des faits dans `EDU-SEI` | Choisir un essai qui permet de distinguer visibilité, compréhension et durée. |
| INCLUSION | Adaptations pédagogiques | Étayage et gestion de groupe dans `ENS-EDU-PSYCHOPEDA` et `PROF-DIDACTIQUE` | Conserver la compétence évaluée et vérifier individuellement l’apprentissage dans le groupe. |
| INCLUSION | Protection | Traitement des conflits dans `ENS-EDU-PSYCHOPEDA` et cadre scolaire dans `EDU-SEI` | Devant une confidence préoccupante, sécuriser, expliquer la transmission et solliciter le référent. |
| INCLUSION | Partenariat famille-école | Acteurs de l’école dans `EDU-SEI` | Négocier une adaptation réaliste et convenir avec la famille d’un indicateur et d’un bilan. |

### Sources des nouveaux contenus

- Français et formats d’épreuve. Le modèle de barème IA et les indications historiques IO et PROF viennent des programmes du dépôt et des constats consignés sous « Annales effectivement analysées » et « Renforcement ». La DECO fournit le contexte du concours direct IA. [Programmes du dépôt](../../backend/data/prep/programmes.js) · [ePEDAGO — CAFOP-IA](https://epedago.men-deco.org/cafop-ia)
- Mathématiques. Le guide de 3ᵉ distingue les patrons, les aires latérales, les sections et les propriétés de réduction dans « Pyramides et cônes ». [DPFC — Mathématiques 3ᵉ, p. 27–28](https://dpfc-ci.net/dpfc/programmes/maths/04.%20Prog%20%C3%89duct%20MATHS%203e%20CND%200923.pdf#page=27)
- Culture générale, sites. Les fiches d’inscription renseignent le bâti et les milieux naturels. [Grand-Bassam](https://whc.unesco.org/fr/list/1322/) · [Mosquées de style soudanais](https://whc.unesco.org/fr/list/1648/) · [Taï](https://whc.unesco.org/fr/list/195/) · [Comoé](https://whc.unesco.org/fr/list/227/) · [Mont Nimba](https://whc.unesco.org/fr/list/155/)
- Culture générale, pratiques. Les fiches et la décision d’inscription documentent les pratiques et leur transmission. [Délégation permanente de la Côte d’Ivoire auprès de l’UNESCO](https://unesco.diplomatie.gouv.ci/conseil-ministre.php?lang=en&num=480) · [Zaouli](https://ich.unesco.org/fr/RL/01255) · [Gbofe](https://ich.unesco.org/fr/assistances/sauvegarde-et-valorisation-du-gbofe-02204) · [Tissage du pagne, décision 18.COM 8.B.27](https://ich.unesco.org/fr/decisions/18.COM/8.B.27)
- Culture générale, optique. Les guides de 4ᵉ et 3ᵉ fondent les notions de sources, propagation, ombres, éclipses, dispersion, filtres et lentilles. [DPFC — Physique-chimie 4ᵉ](https://dpfc-ci.net/wp-content/uploads/dpfc_fichiers/Programmes/prg_secondaire/Physique_Chimie/PHYSIQUE-CHIMIE_4eme.pdf) · [DPFC — Physique-chimie 3ᵉ](https://dpfc-ci.net/wp-content/uploads/dpfc_fichiers/Programmes/prg_secondaire/Physique_Chimie/PHYSIQUE-CHIMIE_3eme.pdf)
- Psychopédagogie. La progression fait travailler la planification, le contrôle et l’évaluation de la stratégie par l’élève. Les cas d’INCLUSION s’appuient sur les repères du MENA et sur la logique d’accompagnement. [EEF — Métacognition et autorégulation, 2ᵉ éd.](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/metacognition) · [MENA — Enseignement](https://www.education.gouv.ci/index.php/Reseaux/enseignement) · [MENA — Rapport d’activités relatif à la réforme éducative](https://www.education.gouv.ci/assets/pdf/Document/Planification/document_74.pdf) · [MENA / Innov-EDU — Plan d’accompagnement](https://www.education.gouv.ci/assets/pdf/Document/Textes/document_213.pdf)
- ECM et Fonction publique. Dispositions retenues dans la loi n° 2023-892 du 23 novembre 2023 : articles 68 à 79, 100 et 105 à 115. L’article 115 abroge le statut de 1992. [Texte officiel de la loi](https://www.drh.finances.gouv.ci/assets/documentations_pdf/loi_2023_892_statut_general_fonct_publ.pdf) · [Ministère de la Fonction publique — décrets d’application](https://www.fonctionpublique.gouv.ci/index.php/front-page/navigator/viewpage/_alaune/2102)

### Validation et limites

- `npm run prep:check` et `npm run prep:pack` passent. Les deux packs ont le même contenu et les 65 empreintes SHA-256 de Git `HEAD` sont identiques aux empreintes régénérées.
- Les deux suites backend passent avec `node --test tests/prepContent.test.js tests/prepCore.test.js` (25 tests). En exécution directe, Jest annonce zéro test enregistré, car ces fichiers utilisent `node:test`. Avec un adaptateur temporaire de `node:test` vers la fonction `test` de Jest, les mêmes 25 tests passent. La commande mobile `node --test tests/` passe ses 89 tests.
- Les exemples et les réponses numériques de `CAFOP-MATH-PATRONS` ont été calculés avec `node -e` avant rédaction. Les résultats sont exacts, exprimés en unités explicites, en fractions ou en multiples de π selon le cas.
- Le niveau 3 demande des étapes au brouillon et corrige l’option ou le résultat final dans l’application. La correction automatique ne note pas la rédaction. En français, le lot ne réattribue pas le barème 5/3/6/6 aux exercices isolés. En psychopédagogie, les cas simulent le format écrit à une échelle courte.
- Le format 3 h avec texte et trois questions pour PROF et le format de l’ECM sont documentés par les sujets 2004–2005. Les modalités d’une session récente restent à confirmer. Les anciens repères IO et RECRUT servent à cibler l’entraînement. Pour la culture générale, les deux axes ajoutés sont des entraînements de rubrique, sans prédiction du contenu d’une session.
- Le module CARRIÈRE cite les conditions légales stables. Il évite les seuils d’évaluation, les limites d’âge chiffrées et le calcul des pensions, qui dépendent de la situation et des textes d’application.
- Les rattachements sont dans les packs. Pour les programmes déjà publiés dynamiquement, le script actuel ignore les programmes existants. Ces rattachements nécessiteraient donc une révision de programme distincte lors d’une publication future. La validation de ce lot est locale.

### Catalogue des titres des leçons existantes

Les codes de ce tableau correspondent aux modules du relevé par programme et matière, y compris les modules partagés. Le brouillon INCLUSION figure dans le relevé pour ses titres L1–L8 conservés.

#### Français

| Module | Titres des leçons dans l’ordre |
|---|---|
| `CAFOP-FR-ORTHO` | Trouver le sujet et accorder le verbe<br>Accorder avec un sujet difficile à repérer<br>Former le pluriel des noms<br>Accorder l’adjectif, y compris la couleur<br>Accorder le participe passé avec être ou avoir<br>Accorder le participe des verbes pronominaux<br>Accorder un participe suivi d’un infinitif<br>Distinguer les homophones les plus courants<br>Choisir l’homophone grâce à sa fonction<br>Bilan méthode — corriger un paragraphe comme au concours |
| `CAFOP-FR-CONJ` | Retrouver le groupe et le radical<br>Conjuguer au présent et à l’impératif<br>Construire le passé composé<br>Raconter à l’imparfait et au passé simple<br>Distinguer futur simple et futur antérieur<br>Exprimer une hypothèse au conditionnel<br>Choisir entre indicatif et subjonctif<br>Rapporter des paroles et accorder les temps<br>Passer de l’actif au passif en gardant le temps<br>Bilan méthode · comme au concours |
| `CAFOP-FR-GRAM` | Reconnaître la nature d’un mot<br>Trouver le sujet, le COD, le COI et le COS<br>Distinguer attributs et circonstances<br>Analyser les expansions du nom<br>Choisir le pronom relatif<br>De la phrase simple à la phrase complexe<br>Analyser les propositions subordonnées<br>Ponctuer la phrase et lire ses limites<br>Analyser une phrase comme au concours |
| `CAFOP-FR-VOCAB` | Trouver un synonyme ou un contraire<br>Retrouver le sens d’un mot dans sa phrase<br>Distinguer homonymes et paronymes<br>Décomposer un mot et reconnaître sa famille<br>Nommer une action ou une qualité<br>Expliquer le sens propre et le sens figuré<br>Choisir un registre de langue<br>Reconnaître cinq figures de style<br>Bilan méthode — Répondre comme au concours |
| `CAFOP-FR-TEXTE` | Lire et dégager l’idée générale<br>Suivre les mouvements du texte<br>Proposer un titre et le justifier<br>Répondre en citant le bon passage<br>Reformuler sans déformer<br>Lire les connecteurs en contexte<br>Reconnaître le type et l’intention<br>Construire un essai de six ou huit lignes<br>Bilan méthode · comme au concours |
| `CAFOP-FR-ESSAI` | Ce que demande l’essai du CAFOP<br>Analyser la consigne<br>Trouver des arguments<br>Illustrer par des exemples<br>Construire le plan d’une dizaine de lignes<br>Relier les idées<br>Rédiger proprement<br>Bilan : un essai complet en 25 minutes |
| `CAFOP-FR-SUJETS` | Sujet 2025 : la compréhension<br>Sujet 2025 : vocabulaire et syntaxe<br>Sujet 2025 : l’essai<br>Sujet 2021 : compréhension et vocabulaire<br>Sujet 2021 : analyse logique et essai<br>Sujet 2023 : préparer l’avenir<br>Gérer les deux heures de l’épreuve<br>Bilan : ta grille d’autocorrection |
| `FR-RESUME` | Comprendre ce que demande un résumé<br>Distinguer thème, thèse et exemple<br>Comprendre les liens entre les idées<br>Retrouver les mouvements du texte<br>Raccourcir sans changer le sens<br>Conserver la manière de parler du texte<br>Calculer et vérifier le nombre de mots<br>Rédiger puis relire un résumé complet |

#### Mathématiques

| Module | Titres des leçons dans l’ordre |
|---|---|
| `CAFOP-MATH-NOMBRES` | Lire et comparer les entiers et les décimaux<br>Appliquer les priorités opératoires<br>Comparer et calculer avec les nombres relatifs<br>Simplifier et comparer des fractions<br>Effectuer les quatre opérations sur les fractions<br>Retrouver des chiffres inconnus<br>Calculer des puissances et écrire en notation scientifique<br>Simplifier et calculer des racines carrées<br>Développer et factoriser avec les identités remarquables<br>Bilan méthode — Comme au concours |
| `CAFOP-MATH-ALGEBRE` | Intervalles et encadrements<br>Résoudre une inéquation<br>Systèmes d’inéquations<br>Systèmes de deux équations<br>Fonctions affines et droites<br>Radicaux et dénominateur rationnel<br>Développer et factoriser<br>Statistiques : effectifs cumulés, moyenne, médiane |
| `CAFOP-MATH-GEOMETRIE` | Vecteurs et relation de Chasles<br>Calculer dans un repère<br>Droites parallèles et perpendiculaires<br>Trigonométrie dans le triangle rectangle<br>Thalès dans les sujets du concours<br>Angles inscrits et angle au centre<br>Solides : cube, pyramide, cône, boule<br>Bilan : réussir le QCM de l’exercice 1 |
| `CAFOP-MATH-ARITH` | Énumérer les diviseurs d’un nombre<br>Appliquer les critères de divisibilité<br>Combiner les critères sans opérer<br>Contrôler une division euclidienne<br>Décomposer en facteurs premiers<br>Calculer le PGCD avec Euclide<br>Trouver le premier multiple commun<br>Partager et carreler sans reste<br>Bilan méthode — raisonner comme au concours |
| `CAFOP-MATH-PROP` | Lire et compléter un tableau de proportionnalité<br>Calculer une part ou un taux<br>Appliquer une variation et retrouver le prix initial<br>Calculer des évolutions successives<br>Utiliser l’échelle d’un plan ou d’une carte<br>Calculer et convertir une vitesse moyenne<br>Calculer un débit ou un rendement de travail<br>Partager une somme proportionnellement<br>Calculer des intérêts simples<br>Bilan méthode — résoudre un problème comme au concours |
| `CAFOP-MATH-MESURES` | Convertir des longueurs, des masses et des capacités<br>Convertir des aires et passer des mètres cubes aux litres<br>Calculer et comparer des durées<br>Reconnaître les figures et justifier leurs propriétés<br>Calculer le tour et la surface d’une figure<br>Mesurer un trapèze, un losange et un disque<br>Calculer le volume d’un solide et la capacité d’une cuve<br>Utiliser Pythagore dans les deux sens<br>Calculer une longueur et prouver un parallélisme avec Thalès<br>Bilan méthode comme au concours |
| `CAFOP-MATH-PROBLEMES` | Isoler l’inconnue dans une équation<br>Résoudre une inéquation et lire sa borne<br>Mettre en équation des âges et des partages<br>Résoudre un système par substitution<br>Résoudre un système par combinaison<br>Retrouver les dimensions d’un rectangle<br>Reconnaître et prolonger une suite<br>Calculer moyenne, médiane et fréquence<br>Calculer une probabilité de tirage<br>Bilan méthode – rédiger comme au concours |
| `CAFOP-MATH-SUJETS` | Sujet 2017 : le marchand de volailles<br>Sujet 2020 : la sortie de recollection<br>Sujet 2020 : calculs avec radicaux et puissances<br>Sujet 2017 : triangle rectangle et fonction affine<br>Sujet 2020 : Thalès dans un triangle<br>Sujet 2019 : la pyramide réduite<br>Sujet 2020 : la série de notes<br>Bilan : réussir l’épreuve complète |

#### Culture générale

| Module | Titres des leçons dans l’ordre |
|---|---|
| `CAFOP-CG-IA` | L’épreuve de culture générale du CAFOP-IA<br>Arts, culture et sport<br>EDHC : élus, nommés et symboles<br>Repères d’histoire<br>Géographie de la Côte d’Ivoire au concours<br>Sang, maladies et santé<br>Matière, électricité et plantes<br>Langue dans l’épreuve de culture générale |
| `CG-INSTIT` | À quoi sert le droit ?<br>D’où viennent les règles de droit ?<br>La Constitution protège et organise<br>Qui exerce le pouvoir exécutif ?<br>Pourquoi deux chambres au Parlement ?<br>Juger les litiges et contrôler la Constitution<br>Conseiller et rechercher un accord<br>Reconnaître les symboles de la République |
| `CAFOP-CG-EDHC` | Qu’est-ce que l’EDHC ?<br>Les grands textes des droits humains<br>Les droits de l’enfant<br>Droits et devoirs du citoyen<br>Démocratie et séparation des pouvoirs<br>Civisme et environnement<br>Tolérance, égalité et lutte contre les discriminations<br>Bilan : répondre aux questions d’EDHC |
| `EDU-SEI` | Lire le parcours de l’enseignement général<br>Rendre la scolarisation effective<br>Identifier les acteurs de l’école<br>Suivre un élève à partir de faits<br>Poser un cadre qui protège<br>Orienter vers des parcours de formation<br>Construire une réponse sur un enjeu éducatif |
| `CAFOP-CG-CI` | La colonisation de la Côte d’Ivoire<br>Vers l’indépendance<br>Les présidents de la République<br>Relief, fleuves et climats<br>Économie et organisation du territoire<br>Les mouvements de la Terre<br>Se repérer : latitude, longitude, climat<br>Vocabulaire de géographie |
| `CAFOP-CG-MONDE` | Les grands empires de l’Afrique de l’Ouest<br>Grandes découvertes et commerce triangulaire<br>Colonisation et indépendances africaines<br>De l’OUA à l’Union africaine<br>CEDEAO, UEMOA et institutions financières<br>L’ONU et ses institutions spécialisées<br>L’Afrique dans l’histoire du monde<br>Bilan : répondre vite aux questions de culture générale |
| `CAFOP-CG-PAYS` | La Côte d’Ivoire et ses voisins<br>Capitales d’Afrique de l’Ouest<br>Capitales d’Afrique centrale, du Nord, de l’Est et australe<br>Les grands fleuves africains<br>Déserts, montagnes et lacs<br>Continents et océans<br>Capitales du monde<br>Bilan : questions de géographie au concours |
| `CAFOP-CG-SCIENCES` | Classer les vertébrés<br>La fleur et la pollinisation<br>Du fruit à la germination<br>La photosynthèse<br>Écosystème et chaîne alimentaire<br>Le sang et ses cellules<br>VIH, paludisme et vaccination<br>Électricité : circuit, tension et puissance |
| `CAFOP-CG-LETTRES` | Réussir les questions auteur – œuvre<br>La littérature ivoirienne<br>La littérature africaine<br>Versification et genres<br>La négritude<br>Instruments de musique et drummologie<br>Couleurs et arts plastiques<br>Cinéma africain et ivoirien |

#### Test psychotechnique

| Module | Titres des leçons dans l’ordre |
|---|---|
| `CAFOP-PSYCHOTECH` | Ce qu’est le test du 2ᵉ tour<br>L’échelle de réponse de A à E<br>Remplir la feuille de réponses<br>Ce qu’explorent les affirmations<br>Répondre sincèrement et rester cohérent<br>Mieux se connaître avant le test<br>Gérer le temps et la concentration<br>Le jour du test : la méthode complète |

#### Psychopédagogie

| Module | Titres des leçons dans l’ordre |
|---|---|
| `ENS-EDU-PSYCHOPEDA` | Comprendre l’adolescence sans étiqueter<br>Passer du concret au raisonnement sur des hypothèses<br>Faire apprendre au-delà de la répétition immédiate<br>Aider juste assez, puis retirer l’aide<br>Soutenir une motivation qui dure<br>Utiliser l’erreur pour ajuster l’aide<br>Adapter les moyens sans enfermer les élèves<br>Conduire un groupe avec un cadre partagé<br>Traiter un conflit et repérer la violence |
| `CAFOP-PROF-PSYCHO` | Les stades du développement selon Piaget<br>Vygotski, Bruner et le rôle des autres<br>Trois théories de l’apprentissage<br>Une tête bien faite : former au transfert<br>Évaluer pour faire apprendre<br>L’école face aux médias et à l’éducation permanente<br>Observer et conseiller un élève-maître<br>Méthode de l’épreuve : un texte, trois questions |
| `CAFOP-PROF-DIDACTIQUE` | De la pédagogie à la didactique<br>Formuler des objectifs et viser des compétences<br>Construire une fiche de préparation<br>Didactique de la lecture<br>Didactique des mathématiques<br>Activités d’éveil et démarche d’investigation<br>Classes nombreuses et classes à plusieurs niveaux<br>Former les élèves-maîtres |
| `CAFOP-PROF-INCLUSION` | Comprendre l’éducation inclusive<br>Repérer un obstacle sans étiqueter<br>Cartographier les obstacles de la classe<br>Adapter les supports et les consignes<br>Organiser la coopération entre élèves<br>Prévenir les humiliations et agir avec prudence<br>Conduire un entretien avec une famille<br>Construire un plan d’accompagnement simple |

#### ECM et Fonction publique

| Module | Titres des leçons dans l’ordre |
|---|---|
| `CG-INSTIT` | À quoi sert le droit ?<br>D’où viennent les règles de droit ?<br>La Constitution protège et organise<br>Qui exerce le pouvoir exécutif ?<br>Pourquoi deux chambres au Parlement ?<br>Juger les litiges et contrôler la Constitution<br>Conseiller et rechercher un accord<br>Reconnaître les symboles de la République |
| `EDU-SEI` | Lire le parcours de l’enseignement général<br>Rendre la scolarisation effective<br>Identifier les acteurs de l’école<br>Suivre un élève à partir de faits<br>Poser un cadre qui protège<br>Orienter vers des parcours de formation<br>Construire une réponse sur un enjeu éducatif |
| `CAFOP-PROF-FONCPUB` | Le statut général de la Fonction publique<br>Devenir fonctionnaire<br>Les droits du fonctionnaire<br>Les obligations du fonctionnaire<br>Les positions du fonctionnaire<br>La discipline et les sanctions<br>Déontologie de l’enseignant<br>Méthode du cas pratique |

## Résultat

L’organisme CAFOP déjà présent au catalogue (`6adf3fe1857bb04cc210e462`) reçoit quatre préparations, une par parcours existant. Aucun organisme ni parcours n’a été créé : les programmes sont rattachés par `organisme.recherche` et le nom exact du parcours, comme les préparations pilotes.

| Programme | Parcours du catalogue | Matières | Modules publiés |
|---|---|---|---|
| `CAFOP-IA` — Concours direct d’entrée au CAFOP | Instituteur adjoint (IA) | Français, Mathématiques, Culture générale, Test psychotechnique | 17 |
| `CAFOP-RECRUT` — Concours exceptionnel d’instituteurs contractuels (2019) | Recrutement exceptionnel des enseignants contractuels | Français, Mathématiques, Culture générale | 8 |
| `CAFOP-IO` — Ancien concours d’entrée des instituteurs ordinaires | Instituteur ordinaire (IO) | Français, Mathématiques, Culture générale | 9 |
| `CAFOP-PROF` — Accès à la formation de professeur de CAFOP | Professeur de CAFOP (concours professionnel) | Psychopédagogie, ECM et Fonction publique | 5 |

**26 modules nouveaux, 224 leçons, 377 exercices notés** (plus 224 mini-questions de leçon non notées). Les modules communs (`CG-INSTIT`, `EDU-SEI`, `FR-RESUME`, `ENS-EDU-PSYCHOPEDA`) sont réutilisés par référence, sans copie. Les modules `CAFOP-*` sont partagés par les trois concours d’instituteurs.

| Module | Matière | Leçons | Exercices (niv. 1/2/3) | Exercices tirés d’annales |
|---|---|---|---|---|
| CAFOP-FR-ORTHO | Français | 10 | 15 (6/5/4) | 5 |
| CAFOP-FR-CONJ | Français | 10 | 15 (6/5/4) | 6 |
| CAFOP-FR-GRAM | Français | 9 | 15 (6/5/4) | 5 |
| CAFOP-FR-VOCAB | Français | 9 | 15 (6/5/4) | 6 |
| CAFOP-FR-TEXTE | Français | 9 | 15 (6/5/4) | 4 |
| CAFOP-MATH-NOMBRES | Mathématiques | 10 | 15 (6/5/4) | 5 |
| CAFOP-MATH-ARITH | Mathématiques | 9 | 15 (6/5/4) | 7 |
| CAFOP-MATH-PROP | Mathématiques | 10 | 15 (6/5/4) | 5 |
| CAFOP-MATH-MESURES | Mathématiques | 10 | 15 (6/5/4) | 5 |
| CAFOP-MATH-PROBLEMES | Mathématiques | 10 | 15 (6/5/4) | 7 |
| CAFOP-CG-CI | Culture générale | 8 | 14 (6/5/3) | 8 |
| CAFOP-CG-MONDE | Culture générale | 8 | 14 (6/5/3) | 11 |
| CAFOP-CG-SCIENCES | Culture générale | 8 | 14 (6/5/3) | 8 |
| CAFOP-CG-LETTRES | Culture générale | 8 | 14 (6/5/3) | 8 |
| CAFOP-PSYCHOTECH | Test psychotechnique | 8 | 14 (6/5/3) | 0 (contenu du test non publié) |
| CAFOP-PROF-PSYCHO | Psychopédagogie | 8 | 14 (6/5/3) | 5 |
| CAFOP-PROF-FONCPUB | ECM et Fonction publique | 8 | 14 (6/5/3) | 3 |

Chaque exercice porte `source` : `annale` (adaptation d’un sujet CAFOP identifié par son `documentId`, contrôlé contre `docs/referentiel-sujets/inventaire-complet.json` : 98 références, toutes valides) ou `original`. Aucune question ouverte n’est notée automatiquement : les épreuves rédactionnelles (essai, dissertation de psychopédagogie, cas pratique) sont entraînées par des exercices vérifiables et par les leçons de méthode.

Les outils existants s’appliquent sans développement spécifique : plan du jour, test de niveau, révisions et cahier d’erreurs, concours blanc chronométré noté sur 20 (`concoursBlanc` de chaque programme), classement, progression synchronisée web/Android, essai gratuit et abonnement.

## Sources officielles et informations confirmées

- [ePEDAGO (DECO) — concours direct régionalisé d’entrée dans les CAFOP-IA, session 2026](https://epedago.men-deco.org/cafop-ia) : nationalité ivoirienne ; 18 à 38 ans au 31 décembre 2025 ; BEPC ou diplôme équivalent (pas d’équivalence de l’enseignement technique) ; calendrier 2026 (épreuves écrites le samedi 11 avril 2026).
- [DECO — « Inscription aux examens et concours pédagogiques, session 2027 »](https://www.men-deco.org/actualite/actu-deco/inscription-aux-examens-et-concours-pedagogiques-session-2027) (11 novembre 2026) : le CAFOP-Instituteur adjoint figure dans la session 2027, sans dates détaillées.
- [Loi n° 2023-892 du 23 novembre 2023 portant Statut général de la Fonction publique](https://www.fonctionpublique.gouv.ci/assets/rubriques/_documentation/STATUT_GENERAL_DE_LA_FONCTION_PUBLIQUE.pdf), texte officiel lu (articles 1-3, 15-38, 46-63, 81-102). Elle remplace la loi n° 92-570 du 11 septembre 1992 : le corrigé ECM de 2004 n’est repris que lorsqu’il reste conforme.

**Non confirmé, donc non présenté comme officiel** : durées, coefficients et barèmes des épreuves du CAFOP-IA (`duree` et `coefficient` à `null`) ; contenu du test psychotechnique (module d’entraînement générique, annoncé comme tel) ; calendrier 2027 (annoncé par la presse — [Ouestin, 28/10/2026](https://ouestin.com/actualite/2026/10/28/calendrier-concours-cafop-2027-inscription-compositions-proclamation-des-resultats/) : écrits le 24 avril 2027, test psychotechnique le 26 juin 2027 — à confirmer sur men-deco.org, aucun compte à rebours n’est affiché). Les épreuves de l’IO, du recrutement exceptionnel et du concours de professeur sont déduites des anciens sujets (`fiabilite: 'anciens-sujets'`).

## Annales effectivement analysées

Les 42 sujets CAFOP gratuits (sessions 1993-2009) ont été téléchargés par l’API publique le 22/11/2026 (accord du propriétaire), rendus en images et lus intégralement ; les sujets de 2010 et après exigent un abonnement et n’ont pas été lus. Corpus : 14 sujets de culture générale, 9 de français, 16 de mathématiques (IO), 3 de psychopédagogie et 1 d’ECM (professeur de CAFOP).

Constats utilisés : en français, un texte suivi de questions de compréhension, vocabulaire, grammaire, conjugaison et orthographe, avec un court essai (2 h, coefficient 4 imprimés sur les sujets IO) ; en mathématiques, 4 à 6 problèmes rédigés (2 h, coefficient 3 sur les sujets IO), avec équations et systèmes dans 10 sujets sur 10 et arithmétique dans 8 sur 10 ; en culture générale, cinq rubriques (arts-culture-sports, littérature, sciences, histoire, géographie), les associations auteur-œuvre revenant dans 12 sujets sur 14 ; pour le professeur de CAFOP, un texte et trois questions (3 h, coefficient 2) et un cas pratique ECM (2 h, coefficient 2).

Plusieurs corrigés imprimés sont faux (requin et caïman classés parmi les mammifères en 1993, alexandrin « de dix pieds », hématies qui « assurent la circulation du sang », régions administratives antérieures à 2011…). Les exercices concernés donnent la réponse exacte et signalent l’erreur.

## Renforcement avec les sujets 2010-2026 (22 novembre 2026, après-midi)

À la demande du propriétaire, les 37 sujets CAFOP de 2010 à 2026 ont été lus directement depuis le stockage (script en lecture seule chargeant `.env` sans afficher aucune valeur ; aucune écriture en base ni sur le stockage). Constats :

- **Durées et coefficients officiels du CAFOP-IA** (imprimés sur les sujets DECO 2021-2025) : français 2 h, coefficient 3 (compréhension 5, vocabulaire 3, structure et syntaxe 6, essai 6) ; mathématiques 2 h, coefficient 1 ; culture générale 1 h, coefficient 2. Ils sont désormais renseignés dans `CAFOP-IA` ; ceux des sujets IO et Professeur aussi.
- **Mathématiques IA** : un QCM d’environ 9 questions puis des exercices du programme de 3ᵉ (radicaux, intervalles, inéquations et systèmes, fonctions affines, vecteurs, repère, trigonométrie, angles inscrits, Thalès, solides, statistiques). Deux modules ajoutés : `CAFOP-MATH-ALGEBRE` et `CAFOP-MATH-GEOMETRIE` (12 et 11 exercices tirés des sujets 2021-2026).
- **Culture générale IA** : rubriques arts-culture-sport, littérature, histoire, géographie, sciences et, depuis 2025, EDHC. Module ajouté : `CAFOP-CG-IA` (14 exercices tirés des sujets 2021-2025).
- **Test psychotechnique** : les cahiers 2022 et 2025 contiennent un **questionnaire de personnalité** d’environ 180 affirmations notées de A à E, pas des tests de logique. `CAFOP-PSYCHOTECH` a été entièrement réécrit (format, échelle, feuille de réponses, cohérence, rythme). Le cahier interdit toute reproduction : aucune affirmation n’est recopiée, les exemples sont originaux.
- **Français IA** : la structure confirme les modules existants ; trois exercices tirés des textes 2021, 2023 et 2025 ont été ajoutés à `CAFOP-FR-TEXTE`.
- Les concours IO et Recrutement exceptionnel reçoivent les modules qui leur manquaient (culture générale CAFOP-CG-*, conjugaison, vocabulaire, algèbre et géométrie).

Total des références d’annales CAFOP contrôlées : 143, toutes valides.

## Extension (22 novembre 2026, fin d’après-midi)

Six modules ajoutés dans la continuité des précédents (chacun cite son module prérequis et se place après lui dans les programmes) :

| Module | Suite de | Leçons | Exercices | Exercices tirés d’annales |
|---|---|---|---|---|
| CAFOP-FR-ESSAI — Rédiger l’essai | CAFOP-FR-TEXTE | 8 | 14 | 4 |
| CAFOP-FR-SUJETS — Sujets de français corrigés (2021, 2023, 2025) | tous les modules de français | 8 | 14 | 21 |
| CAFOP-MATH-SUJETS — Sujets de mathématiques corrigés (2017-2021) | tous les modules de mathématiques | 8 | 14 | 12 |
| CAFOP-CG-EDHC — Droits de l’homme et citoyenneté | CG-INSTIT, CAFOP-CG-IA | 8 | 14 | 2 |
| CAFOP-CG-PAYS — Pays, capitales et géographie du monde | CAFOP-CG-MONDE, CAFOP-CG-CI | 8 | 14 | 1 |
| CAFOP-PROF-DIDACTIQUE — Didactique et préparation de la classe | CAFOP-PROF-PSYCHO | 8 | 14 | 3 |

Faits instables volontairement écartés : composition actuelle de la CEDEAO (retrait du Mali, du Burkina Faso et du Niger en 2025), titulaires actuels de fonctions. Total des références d’annales CAFOP contrôlées : 186.

## Publication

- Pack fichier : `npm run prep:pack` (fait : 56 modules, 544 leçons, 818 exercices, 12 programmes).
- Base où la publication dynamique est active (génération ≥ 1) : `node scripts/prep/publierNouveautes.js --uri=<mongodb> [--apply]`. Le script est à blanc par défaut, idempotent, n’ajoute que les codes absents, ne modifie aucun contenu publié et refuse une base distante sans `--autoriser-distant`. Testé sur une copie locale de `fatafalta-test-web` : génération 1 → 2 (17 modules + 4 programmes, tous rattachés à l’organisme CAFOP), seconde exécution sans ajout.
- Depuis le 2 décembre 2026, utiliser `cd backend && npm run prep:publier` (à blanc), puis `-- --apply` : le script complète aussi les parcours déjà publiés par ajout des nouveaux modules en fin de matière, sauvegarde la publication avant écriture et permet `--annuler=<génération>`. Voir `README.md`, « Mettre en ligne du nouveau contenu sans redéploiement ».

## Limites et suite

1. **Vidéos** : aucune vidéo CAFOP n’est encore rattachée (quota ChatGPT épuisé pendant le lot). Les leçons fonctionnent sans vidéo ; procédure : `docs/videos/videos-externes.md`.
2. **Annales 2010-2026** : lues le 22/11/2026 (voir « Renforcement ») ; certains scans IA (français 2017, 2022, 2024 ; culture générale 2017, 2020 ; maths 2011-2014) n’ont été que survolés.
3. **Concours blanc par matière** : le moteur propose un concours blanc par programme (toutes matières). Un concours blanc par matière demanderait un développement.
4. **Relecture humaine** : les modules de français et de mathématiques ont été rédigés par ChatGPT puis entièrement revérifiés (calculs refaits, deux doublons corrigés) ; la culture générale, le test psychotechnique et les modules du professeur ont été rédigés par Claude. Une relecture par un enseignant reste conseillée avant mise en avant commerciale.
