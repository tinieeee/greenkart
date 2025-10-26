export class Common{
    navigateToUrl(){
        const baseUrl = Cypress.config('baseUrl');

        if (!baseUrl) {
            throw new Error('Base URL is not defined in Cypress configuration.');
        }
        cy.visit(baseUrl);
    }

    getText(selector: string,expectedText: string){
       cy.get(selector).filter(`:contains("${expectedText}")`)
       .should('be.visible')
       .and('contain.text',expectedText);

    }

    loadShouldNotExist(){
        cy.get('.loading').should('not.exist');
    }

}
export const common = new Common()
