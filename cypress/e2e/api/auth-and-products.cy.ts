describe('API: health, auth and products', { tags: ['@api', '@smoke', '@regression'] }, () => {
  it('GET /api/health returns ok', () => {
    cy.request('/api/health').then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body).to.deep.eq({ status: 'ok' });
    });
  });

  it('POST /api/login returns a token for valid credentials', () => {
    cy.request('POST', '/api/login', { email: 'qa@example.com', password: 'Password123!' }).then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body.token).to.be.a('string').and.have.length.greaterThan(10);
      expect(body.user).to.deep.eq({ email: 'qa@example.com', name: 'Sagar QA' });
    });
  });

  it('POST /api/login returns 401 for a wrong password', () => {
    cy.request({
      method: 'POST',
      url: '/api/login',
      body: { email: 'qa@example.com', password: 'nope' },
      failOnStatusCode: false,
    }).then(({ status, body }) => {
      expect(status).to.eq(401);
      expect(body.error).to.eq('Invalid email or password');
    });
  });

  it('POST /api/login returns 401 when the body is empty', () => {
    cy.request({ method: 'POST', url: '/api/login', body: {}, failOnStatusCode: false })
      .its('status')
      .should('eq', 401);
  });

  it('GET /api/products returns a list with the right shape', () => {
    cy.request('/api/products').then(({ body }) => {
      expect(body).to.have.length(6);
      body.forEach((p: Record<string, unknown>) => {
        expect(p).to.have.all.keys('id', 'name', 'price', 'category', 'stock');
        expect(p.price).to.be.a('number').and.be.greaterThan(0);
      });
    });
  });

  it('GET /api/products?q= filters by name (case-insensitive)', () => {
    cy.request('/api/products?q=KEYBOARD').its('body').should('have.length', 1);
  });

  it('GET /api/products?category= filters by category', () => {
    cy.request('/api/products?category=displays').its('body').should('have.length', 1);
  });

  it('GET /api/products/:id returns one product', () => {
    cy.request('/api/products/4').its('body.name').should('eq', '27" Monitor');
  });

  it('GET /api/products/:id returns 404 for an unknown id', () => {
    cy.request({ url: '/api/products/999', failOnStatusCode: false }).then(({ status, body }) => {
      expect(status).to.eq(404);
      expect(body.error).to.eq('Product not found');
    });
  });
});
