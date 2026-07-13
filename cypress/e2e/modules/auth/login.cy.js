describe('Login Test', () => {
    beforeEach(() => {
      cy.visit(Cypress.env('HOST') + '/login'); // sostituisci con il percorso corretto alla tua pagina di login
      cy.intercept('GET', Cypress.env('VUE_APP_API') + '/phone-prefix').as('phonePrefixCall');
      cy.intercept('GET', Cypress.env('VUE_APP_API') + '/auth/me').as('authMeCall');
    });
  
    it('logs in with correct api', () => {
      // Ascolta le chiamate API
      cy.get('[data-test=login-prefix]').click();
    
      // Attendi che la chiamata API sia completata
      //cy.wait('@authMeCall');
      //cy.wait('@phonePrefixCall');
      cy.wait(2000);

      cy.get('[data-test=login-states]').children().should((elements) => expect(elements).to.have.length.greaterThan(1));
    });
    it('logs in with correct credentials', () => {
      cy.get('[data-test=login-prefix]').click();
      cy.get('[data-test=login-states]') // Seleziona l'elemento con data-test=login-states
        .find('[data-test=login-state]') // Trova tutti gli elementi figli con data-test=login-state
        .contains('+39') // Filtra gli elementi che contengono il testo 'IT'
        .click();
        cy.get('[data-test=login-phone]').should('be.visible');

        // Immetti del testo nel campo ion-input
        cy.get('[data-test=login-phone]').type('1234567890');
        cy.get('ion-button[data-test=auth-action]').shadow().find('button').click();
        cy.url().should('include', '/verify-code');
    });
});