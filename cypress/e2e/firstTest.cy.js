describe('favorite book tests for login user', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.login(`test@test.com`, `test`)
  })

  it(`succesfully log in`, () => {
  cy
    .contains(`Log out`)
    .should(`be.visible`)
    .and(`not.be.disabled`)

  cy
  .contains('Добро пожаловать')
  .should(`be.visible`)
  })

  it(`add book and add favorite list now`, () => {
    cy
    .contains('Add new')
    .click()

    cy.fillingFormNewBook(`Азбука`, `Учим читать с 1 года`, `Иванов И.И.`)   

    cy
      .contains('add to favorite')
      .parent()
      .find('#favorite')
      .check()

    cy
      .contains('Submit')
      .click()

    cy
      .foundBook(`Азбука`, `Иванов И.И.`)
      .contains('Delete from favorite')
      .should(`be.visible`)
      .and(`be.enabled`)
  })

  it(`add not favorite book`, () => {
    cy
    .contains('Add new')
    .click()

    cy.fillingFormNewBook(`Азбука`, `Учим читать с 2 лет`, `Петров П.П.`)   

    cy
      .contains('Submit')
      .click()

    cy
      .foundBook(`Азбука`, `Петров П.П.`)
      .contains('Add to favorite')
      .should(`be.visible`)
      .and(`be.enabled`)
  })

  it(`add favorite book from not favorite list`, () => {
    cy
      .foundBook('Азбука', 'Петров П.П.')
      .then(() => {
        cy
          .contains('Add to favorite')
          .click()
        })
  })

  it('should add dubble book', () => {
    cy
    .contains('Add new')
    .click()

    cy
      .fillingFormNewBook(`Азбука`, `Учим читать с 2 лет`, `Петров П.П.`, {timeout: 1000})
      .contains('Эта книга уже существует!')
      .should('exist')
      .and('be.visible') 
  })

  it('should description favorite book', () => {
    cy
      .foundBook(`Азбука`, `Иванов И.И.`)
      .find('.card-body')
      .click()

    cy
      .get('.col-md-7 > :nth-child(2)')
      .should('have.text', 'Учим читать с 1 года')
  })

  it('should delete from favorite', () => {
    cy
      .foundBook('Азбука', 'Иванов И.И.')
      .contains('Delete from favorite')
      .click({ timeout: 2000 })

    cy
      .contains('Add to favorite')
      .should(`be.visible`)
      .and(`be.enabled`)
      .click()
  });
})  


it(`should not succesfully log in with (" ", " ")`, () => {
  cy
    .visit('/', {timeout: 3000})
    .login(` `, ` `)
  
  cy
    .get('#mail')
    .then(($el) => $el[0].checkValidity())
    .should(`be.false`)
  })

it('should download page', () => {
  cy.visit('/', {timeout: 3000})

  cy.contains('Log in').shouldVisible

  cy.contains('Books list').shouldVisible
})