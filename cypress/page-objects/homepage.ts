import { common } from "cypress/page-objects/common"
export class HomePage{

    verifyHomePageUrl(){
         cy.url().should('include','seleniumPractise')
    }

    verifyHomePageContents(){
        this.verifyHeaderContents() 
    }

    verifyHeaderContents(){
        common.getText('.brand.greenLogo','GREEN')
        common.getText('.redLogo','KART')
        cy.findByPlaceholderText(/search for vegetables and fruits/i).should('be.visible')
        cy.findByRole('link',{name: /top deals/i}).should('be.visible')
        cy.findByRole('link',{name: /flight booking/i}).should('be.visible')
        cy.findByAltText('Cart').should('be.visible')
        const tableContents = ['Items', 'Price']
        cy.get('table').each(($row, index) => {
            cy.wrap($row).find('td').first().should('contain.text', tableContents[index]);
        });
    }

    kartProductsVisible(){
    cy.get('.product').each(($product) => {
     const name = $product.find('.product-name').text();
     const price = $product.find('.product-price').text();

        if (name.includes('Pomegranate - 1 Kg') && price.includes('95')) {
            cy.wrap($product).should('be.visible');
            return false; // stop iteration once found
        }
        });
    }


}
export const homepage = new HomePage()
