Cypress.Commands.add('login', (email, password) => {
    cy.visit('http://localhost:3000/')
    cy
    .contains('Log in')
    .click()

    cy
    .get('#mail')
    .type(email)

    cy
    .get('#pass')
    .type(password)
    
    cy
    .contains('Submit')
    .click() 
})

Cypress.Commands.add('fillingFormNewBook', (title, description, authors) => {
  cy
    .contains('Book description')
    .should('be.visible')
    
  cy.foundBook(title, authors).then(($book) => {
    if ($book.length === 0) {
      cy.get('#title').type(title)
      cy.get('#description').type(description)
      cy.get('#authors').type(authors)
    } else {
      return cy.log(`Book "${title}" by "${authors}" already exists`)
    }  
  })
})

Cypress.Commands.add('foundBook', (title, author) => {
  return cy.get('.card-body').then(($cards) => {
    let foundBook = null
    
    $cards.each((index, card) => {
      const cardText = card.innerText.replace(/\s+/g, ' ').trim()

      if (cardText === `${title} ${author}`) {
        foundBook = card.parentElement
        return false
      }
    })

    if (foundBook) {
      cy.log(`✅ Book found: "${title}" by "${author}"`)
      cy.wrap(foundBook) 
    } else {
      cy.log(`❌ Book not found: "${title}" by "${author}"`)
      return cy.wrap([]);
    }
  })
})