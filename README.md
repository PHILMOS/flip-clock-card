# Flip Clock Card

Horloge à volets rétro pour les tableaux de bord Home Assistant.

![Aperçu](images/preview.png)

- Animation de bascule à chaque changement
- S'adapte à la largeur disponible
- Aucune dépendance, aucune police à charger
- Éditeur visuel

## Installation

### HACS (dépôt personnalisé)

1. HACS → ⋮ → **Dépôts personnalisés**
2. URL : `https://github.com/PHILMOS/flip-clock-card`, type : **Dashboard**
3. Téléchargez **Flip Clock Card**, puis rechargez la page.

### Manuelle

1. Copiez `flip-clock-card.js` dans `/config/www/` (redémarrez Home Assistant si vous venez de créer `www`).
2. **Paramètres → Tableaux de bord → ⋮ → Ressources** : ajoutez `/local/flip-clock-card.js?v=1`, type **Module JavaScript**.
3. Rechargez la page avec Ctrl+F5.

## Utilisation

```yaml
type: custom:flip-clock-card
```

| Option | Défaut | Description |
| --- | --- | --- |
| `show_seconds` | `true` | Affiche les secondes |
| `time_format` | `"24"` | `"24"` ou `"12"` |
| `leading_zero` | `true` | `09` au lieu de `9` |
| `animation` | `true` | Animation des volets (coupée si l'appareil demande de réduire les animations) |
| `background` | `false` | Affiche le fond de carte du thème |
| `max_width` | `600` | Largeur maximale de l'horloge, en pixels |
| `time_zone` | selon le profil | Fuseau horaire, par exemple `Europe/Paris` |
| `card_color` | `#2b2b2b` | Couleur des volets |
| `digit_color` | `#e8e6e8` | Couleur des chiffres |
| `separator_color` | couleur du texte du thème | Couleur des deux-points |

## Licence

Code sous [licence MIT](LICENSE). Les chiffres sont dérivés de la police
[Anton](https://github.com/googlefonts/AntonFont), sous
[SIL Open Font License 1.1](licenses/Anton-OFL.txt).
