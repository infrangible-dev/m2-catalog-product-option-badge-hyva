# Infrangible Catalog Product Option Badge Hyvä

Shows the badges of the selected custom options on the product image in stores with a Hyvä theme, like
[Catalog Product Option Badge](https://www.infrangible.dev/modules/catalog-product-option-badge) in Luma.

## Features

- Images of the selected values, or of the option itself, as circles on the main image of the product page.
- Up to five badges at the same time, in the order of the options.
- The badges follow every change of the options, also when a product in the cart is edited.

## How it works

The images and their fields in the admin are in the base module. This module replaces its template for the product page, and
adds the script and the styles for the gallery of Hyvä. It works with the CSP version of the theme, too.

## Configuration

There are no settings. The data is entered at the custom options of a product, see the base module.

## Requirements

- Magento Open Source or Adobe Commerce 2.4.6 or newer
- PHP 8.1 or newer
- Hyvä Theme 1.3.11 or newer
- `infrangible/m2-catalog-product-option-badge` 2.0

## Installation

```bash
composer require infrangible/m2-catalog-product-option-badge-hyva
bin/magento module:enable Infrangible_CatalogProductOptionBadgeHyva
bin/magento setup:upgrade
```

In production mode, also run `bin/magento setup:di:compile` and `bin/magento setup:static-content:deploy`.

Generate the styles of the Hyvä theme again afterwards (`bin/magento hyva:config:generate`, then `npm run build` in the
folder `web/tailwind` of the theme).

## License

Infrangible Catalog Product Option Badge Hyvä is licensed under the MIT License - see the LICENSE file for details.
