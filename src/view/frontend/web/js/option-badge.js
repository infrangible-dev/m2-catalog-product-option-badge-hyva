/**
 * Shows the badges of the selected custom options on the main image of the product page.
 *
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */
(function () {
    'use strict';

    const MAX_BADGES = 5,
        wrapper = document.querySelector('#product-options-wrapper'),
        data = document.querySelector('[data-option-badges]'),
        config = data ? JSON.parse(data.dataset.optionBadges) : {};

    if (!wrapper || !data) {
        return;
    }

    /**
     * Returns the ID of the custom option of a field.
     *
     * @param {HTMLElement} field
     *
     * @return {String}
     */
    function getOptionId(field) {
        const match = /^options(?:_|\[)(\d+)/.exec(field.getAttribute('name') || '');

        return match ? match[1] : '';
    }

    /**
     * Returns the entered or selected values of a field.
     *
     * @param {HTMLElement} field
     *
     * @return {String[]}
     */
    function getValues(field) {
        if (field.type === 'radio' || field.type === 'checkbox') {
            return field.checked && field.value ? [field.value] : [];
        }

        if (field.nodeName === 'SELECT') {
            return Array.from(field.selectedOptions, (entry) => entry.value).filter(Boolean);
        }

        return field.value && field.type !== 'hidden' ? [field.value] : [];
    }

    /**
     * Returns the addresses of the badges of the current selection, in the order of the options.
     *
     * @return {String[]}
     */
    function getBadges() {
        const selection = new Map();

        wrapper.querySelectorAll('input, select, textarea').forEach(function (field) {
            const optionId = getOptionId(field);

            if (config[optionId]) {
                selection.set(optionId, (selection.get(optionId) || []).concat(getValues(field)));
            }
        });

        return Array.from(selection).flatMap(function ([optionId, values]) {
            const option = config[optionId],
                badges = values.map((value) => (option.values || {})[value]).filter(Boolean);

            return !badges.length && values.length && option.badge ? [option.badge] : badges;
        });
    }

    /**
     * Returns the element around the main image.
     *
     * @return {HTMLElement|null}
     */
    function getImageContainer() {
        const image = document.querySelector('#gallery img');

        return image ? image.closest('.relative') || image.parentElement : null;
    }

    /**
     * Replaces the shown badges by those of the current selection.
     */
    function render() {
        const container = getImageContainer(),
            badges = getBadges().slice(0, MAX_BADGES),
            list = document.createElement('div');

        document.querySelectorAll('.product-option-badges').forEach((element) => element.remove());

        if (!container || !badges.length) {
            return;
        }

        list.className = 'product-option-badges';

        badges.forEach(function (url) {
            const image = document.createElement('img');

            image.alt = '';
            image.className = 'product-option-badge';
            image.src = url;
            list.append(image);
        });

        container.append(list);
    }

    wrapper.addEventListener('change', render);
    wrapper.addEventListener('input', render);
    render();
}());
