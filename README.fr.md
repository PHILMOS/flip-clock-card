# Flip Clock Card

[English](README.md) · **Français**

Horloge à volets rétro pour les tableaux de bord Home Assistant.

![Aperçu](images/preview.png)

- Animation de bascule à chaque changement
- Date facultative au-dessus de l'heure, au format de votre choix
- S'adapte à la largeur disponible
- Aucune dépendance, aucune police à charger
- Ligne d'information sous l'heure : température, réveil, météo…
- Mode nuit selon l'heure, le soleil ou une entité
- Actions au toucher : appui simple, appui long, double appui
- Un volet par nombre ou par chiffre
- Cinq thèmes prêts à l'emploi
- Éditeur visuel en français et en anglais

## Intégration à Home Assistant

### Avec HACS (recommandé)

[![Ouvrir dans HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=PHILMOS&repository=flip-clock-card&category=plugin)

Cliquez sur le bouton ci-dessus, ou :

1. Ouvrez **HACS → ⋮ → Dépôts personnalisés**.
2. Ajoutez `https://github.com/PHILMOS/flip-clock-card` avec le type **Dashboard**.
3. Cherchez **Flip Clock Card** et cliquez sur **Télécharger**.
4. Rechargez la page avec Ctrl+F5.

HACS ajoute normalement la ressource automatiquement, sauf si vos ressources sont gérées en YAML (voir plus bas).

### Sans HACS

1. Copiez [`flip-clock-card.js`](flip-clock-card.js) dans le dossier `www` de votre configuration (`/config/www/`). Si vous venez de créer ce dossier, redémarrez Home Assistant.
2. Allez dans **Paramètres → Tableaux de bord → ⋮ → Ressources → Ajouter une ressource**. Si « Ressources » n'apparaît pas, activez le mode avancé dans votre profil.
   - URL : `/local/flip-clock-card.js?v=1`
   - Type : **Module JavaScript**
3. Rechargez la page avec Ctrl+F5.

### Ressources gérées en YAML

Dans `configuration.yaml` :

```yaml
lovelace:
  resources:
    - url: /local/flip-clock-card.js?v=1
      type: module
```

Avec HACS, l'URL est `/hacsfiles/flip-clock-card/flip-clock-card.js`.

### Ajouter la carte au tableau de bord

1. Ouvrez votre tableau de bord et cliquez sur **Modifier → Ajouter une carte**.
2. Cherchez **Flip Clock Card**.
3. Réglez les options dans l'éditeur visuel, puis enregistrez.

Ou, avec une carte **Manuel** :

```yaml
type: custom:flip-clock-card
```

<img src="images/editeur.png" alt="Éditeur visuel de la carte" width="600">

## Options

| Option | Défaut | Description |
| --- | --- | --- |
| `clock_theme` | `classic` | Thème de couleurs (voir [Thèmes](#thèmes)) |
| `show_date` | `false` | Affiche la date au-dessus de l'heure |
| `date_format` | `dddd D MMMM YYYY` | Format de la date (voir [Format de la date](#format-de-la-date)) |
| `date_size` | `100` | Taille de la date, en % (`50` = deux fois plus petite). Limitée à la largeur de l'horloge |
| `date_font` | police du thème | Police de la date (voir [Polices](#polices)) |
| `date_color` | couleur du texte du thème | Couleur de la date |
| `show_seconds` | `true` | Affiche les secondes |
| `time_format` | `"24"` | `"24"` ou `"12"` |
| `leading_zero` | `true` | `09` au lieu de `9` |
| `animation` | `true` | Animation des volets (coupée si l'appareil demande de réduire les animations) |
| `background` | `false` | Affiche le fond de carte du thème |
| `split_digits` | `false` | Un volet par chiffre au lieu d'un par nombre |
| `max_width` | `600` | Largeur maximale de l'horloge, en pixels |
| `time_zone` | selon le profil | Fuseau horaire, par exemple `Europe/Paris` |
| `card_color` | selon le thème | Couleur des volets |
| `seconds_card_color` | comme `card_color` | Couleur du volet des secondes |
| `digit_font` | chiffres intégrés | Police des chiffres (voir [Polices](#polices)) |
| `digit_size` | `100` | Taille des chiffres, en %. Limitée à la taille du volet (environ 125 % avec les chiffres intégrés) |
| `digit_color` | selon le thème | Couleur des chiffres |
| `seconds_digit_color` | comme `digit_color` | Couleur des chiffres des secondes |
| `separator_color` | couleur du texte du thème | Couleur des deux-points |

### Ligne d'information

<img src="images/exemple-info.png" alt="Température, réveil et soleil sous l'horloge" width="400">

| Option | Défaut | Description |
| --- | --- | --- |
| `info_entities` | | Entités affichées sous l'heure |
| `info_names` | `false` | Affiche aussi le nom des entités |
| `info_size` | `100` | Taille du texte, en % |
| `info_color` | couleur du texte du thème | Couleur du texte et des icônes |

Chaque entité peut être un simple identifiant, ou un objet avec `name`, `icon` et `attribute` :

```yaml
type: custom:flip-clock-card
info_entities:
  - sensor.temperature_exterieure
  - entity: sensor.telephone_next_alarm
    icon: mdi:alarm
  - entity: sun.sun
    name: Soleil
    attribute: elevation
```

Toucher une information ouvre les détails de l'entité.

### Mode nuit

<img src="images/mode-nuit.png" alt="L'horloge le jour et la nuit" width="700">

| Option | Défaut | Description |
| --- | --- | --- |
| `night_mode` | `off` | `off`, `schedule` (selon l'heure), `sun` (du coucher au lever du soleil) ou `entity` |
| `night_start` | `"22:00"` | Début de la nuit, avec `schedule` |
| `night_end` | `"07:00"` | Fin de la nuit, avec `schedule` |
| `night_entity` | | Avec `entity` : c'est la nuit quand cette entité est à `on` |
| `night_brightness` | `40` | Luminosité de l'horloge la nuit, en % |
| `night_card_color` | inchangée | Couleur des volets la nuit |
| `night_digit_color` | inchangée | Couleur des chiffres, des deux-points, de la date et de la ligne d'information la nuit |

```yaml
type: custom:flip-clock-card
night_mode: schedule
night_start: "22:00"
night_end: "07:00"
night_digit_color: "#ff5a36"
```

Les heures suivent le fuseau horaire de l'horloge. Le mode `sun` utilise l'entité `sun.sun`.
Seule l'horloge s'assombrit : la luminosité de l'écran ne change pas.

### Actions au toucher

| Option | Déclenchement |
| --- | --- |
| `tap_action` | Appui simple (ou touche Entrée) |
| `hold_action` | Appui long (une demi-seconde) |
| `double_tap_action` | Double appui |
| `entity` | Entité visée par `toggle` et `more-info` |

Ce sont les [actions habituelles de Home Assistant](https://www.home-assistant.io/dashboards/actions/) :
`navigate`, `url`, `toggle`, `more-info`, `perform-action`, `assist`… Sans réglage, toucher l'horloge ne fait rien.

```yaml
type: custom:flip-clock-card
entity: light.salon
tap_action:
  action: toggle
hold_action:
  action: navigate
  navigation_path: /lovelace/0
double_tap_action:
  action: perform-action
  perform_action: script.turn_on
  target:
    entity_id: script.bonne_nuit
```

### Thèmes

![Thèmes](images/themes.png)

| `clock_theme` | Aspect |
| --- | --- |
| `classic` | Noir classique |
| `white` | Blanc |
| `orange` | Rétro orange |
| `red` | Rouge aéroport |
| `transparent` | Chiffres seuls, sans volets |

Les couleurs que vous réglez vous-même restent prioritaires sur celles du thème. Dans l'éditeur visuel,
choisir un thème réinitialise les couleurs des volets et des chiffres, que vous pouvez ensuite modifier :

```yaml
type: custom:flip-clock-card
clock_theme: red
seconds_card_color: navy
```

### Format de la date

Les noms des jours et des mois suivent la langue de votre profil Home Assistant.

| Code | Résultat | | Code | Résultat |
| --- | --- | --- | --- | --- |
| `dddd` | mercredi | | `MMM` | déc. |
| `ddd` | mer. | | `MM` | 12 |
| `DD` | 05 | | `M` | 12 |
| `D` | 5 | | `YYYY` | 2026 |
| `MMMM` | décembre | | `YY` | 26 |

Le texte entre crochets est affiché tel quel : `[Nous sommes le] D MMMM` donne « Nous sommes le 5 décembre ».
La première lettre est toujours mise en majuscule.

### Polices

`date_font` et `digit_font` acceptent toute valeur CSS `font-family` :

```yaml
type: custom:flip-clock-card
show_date: true
date_font: "Georgia, serif"
digit_font: "Impact, sans-serif"
```

Les chiffres sont affichés en gras et ajustés à la taille des volets. Les polices condensées
les remplissent le mieux : une police large donne des chiffres moins hauts.

La police doit être installée sur l'appareil qui affiche la carte, sinon la suivante de la liste est utilisée.
Pour avoir la même partout, chargez-la comme ressource. Exemple avec Oswald, de Google Fonts :

1. **Paramètres → Tableaux de bord → ⋮ → Ressources → Ajouter une ressource**
   - URL : `https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&display=swap`
   - Type : **Feuille de style**
2. Dans la carte : `date_font: "Oswald, sans-serif"` et/ou `digit_font: "Oswald, sans-serif"`

<img src="images/exemple-police.png" alt="Date et chiffres en Oswald" width="400">

Cette méthode demande un accès à Internet et contacte les serveurs de Google.

## Exemples

Date au-dessus de l'heure :

```yaml
type: custom:flip-clock-card
show_date: true
date_format: "dddd D MMMM YYYY"   # ou "DD/MM/YYYY", "ddd D MMM"...
date_size: 80
```

<img src="images/exemple-date.png" alt="Date au-dessus de l'heure" width="400">

Heures et minutes, au format 12 heures :

```yaml
type: custom:flip-clock-card
show_seconds: false
time_format: "12"
leading_zero: false
```

<img src="images/exemple-12h.png" alt="Heures et minutes au format 12 heures" width="400">

Horloge d'un autre fuseau, avec un titre :

```yaml
type: vertical-stack
cards:
  - type: markdown
    content: "## New York"
  - type: custom:flip-clock-card
    time_zone: America/New_York
    show_seconds: false
```

<img src="images/exemple-fuseau.png" alt="Horloge de New York avec un titre" width="400">

Grande horloge pour une tablette murale, dans une vue de type **Panneau (une seule carte)** :

```yaml
type: custom:flip-clock-card
show_date: true
max_width: 1200
```

<img src="images/exemple-tablette.png" alt="Horloge en grand dans une vue Panneau" width="600">

Couleurs personnalisées :

```yaml
type: custom:flip-clock-card
card_color: "#0d3b66"
digit_color: "#faf0ca"
separator_color: "#f4d35e"
```

<img src="images/exemple-couleurs.png" alt="Couleurs personnalisées" width="400">

Un volet par chiffre, comme sur les anciens panneaux de gare :

```yaml
type: custom:flip-clock-card
split_digits: true
```

<img src="images/exemple-volets.png" alt="Un volet par chiffre" width="400">

Secondes d'une autre couleur :

```yaml
type: custom:flip-clock-card
seconds_card_color: "#b3261e"
seconds_digit_color: "#ffe08a"
```

<img src="images/exemple-secondes.png" alt="Secondes d'une autre couleur" width="400">

## Mise à jour

- **HACS** : installez la mise à jour proposée, puis rechargez la page.
- **Manuelle** : remplacez le fichier et augmentez le numéro dans l'URL de la ressource (`?v=2`) pour contourner le cache.

## Dépannage

| Problème | Solution |
| --- | --- |
| `Custom element doesn't exist: flip-clock-card` | Vérifiez que la ressource existe avec le type **Module JavaScript**, puis rechargez avec Ctrl+F5. |
| Erreur 404 sur `/local/flip-clock-card.js` | Le fichier doit être dans `/config/www/`. Redémarrez Home Assistant si `www` vient d'être créé. |
| L'ancienne version s'affiche encore | Videz le cache du navigateur. Dans l'application mobile, réinitialisez le cache de l'interface dans ses réglages. |
| L'heure est décalée | Par défaut, c'est l'heure de l'appareil, ou celle du serveur selon votre profil. Fixez `time_zone` pour l'imposer. |
| Les volets ne s'animent pas | Vérifiez `animation: true` et que l'appareil ne demande pas de réduire les animations. |

## Licence

Code sous [licence MIT](LICENSE). Les chiffres sont dérivés de la police
[Anton](https://github.com/googlefonts/AntonFont), sous
[SIL Open Font License 1.1](licenses/Anton-OFL.txt).
