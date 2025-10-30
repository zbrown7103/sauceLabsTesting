import { $ } from '@wdio/globals'
import Page from './page.js';

/**
 * sub page containing specific selectors and methods for a specific page
 */
class ProductsPage extends Page {
    /**
     * define selectors using getter methods
     */
    item(itemNumber) {
        return $(`#item_${itemNumber}_title_link`);
    }

    get header() {
        return $('.inventory_details_name')
    }
}

export default new ProductsPage();
