describe('API: orders', { tags: ['@api', '@regression'] }, () => {
  let token: string;
  const customer = { name: 'Sagar Khalasi', address: '12 MG Road, Ahmedabad' };

  beforeEach(() => {
    cy.request('POST', '/api/login', { email: 'qa@example.com', password: 'Password123!' })
      .its('body.token')
      .then((t) => {
        token = t;
      });
  });

  const post = (body: Record<string, unknown>, auth = true) =>
    cy.request({
      method: 'POST',
      url: '/api/orders',
      body,
      headers: auth ? { Authorization: `Bearer ${token}` } : {},
      failOnStatusCode: false,
    });

  it('rejects requests without a token (401)', () => {
    post({ items: [{ productId: 1, quantity: 1 }], customer }, false).its('status').should('eq', 401);
    cy.request({ url: '/api/orders', failOnStatusCode: false }).its('status').should('eq', 401);
  });

  it('creates an order and calculates the total', () => {
    post({ items: [{ productId: 1, quantity: 2 }, { productId: 6, quantity: 1 }], customer }).then(
      ({ status, body }) => {
        expect(status).to.eq(201);
        expect(body.id).to.match(/^ORD-\d+$/);
        expect(body.total).to.eq(110.9);
        expect(body.createdAt).to.be.a('string');
      },
    );
  });

  it('lists the created orders', () => {
    post({ items: [{ productId: 5, quantity: 1 }], customer });
    cy.request({ url: '/api/orders', headers: { Authorization: `Bearer ${token}` } })
      .its('body')
      .should('have.length', 1)
      .its(0)
      .should('deep.include', { total: 32.75 });
  });

  it('returns 400 for an empty cart', () => {
    post({ items: [], customer }).then(({ status, body }) => {
      expect(status).to.eq(400);
      expect(body.error).to.eq('Cart is empty');
    });
  });

  it('returns 400 when customer details are missing', () => {
    post({ items: [{ productId: 1, quantity: 1 }], customer: { name: '' } })
      .its('status')
      .should('eq', 400);
  });

  it('returns 400 for an unknown product', () => {
    post({ items: [{ productId: 999, quantity: 1 }], customer }).its('body.error').should('contain', 'Unknown product');
  });

  it('returns 409 when the product is out of stock', () => {
    post({ items: [{ productId: 3, quantity: 1 }], customer }).then(({ status, body }) => {
      expect(status).to.eq(409);
      expect(body.error).to.eq('USB-C Hub is out of stock');
    });
  });

  it('returns 409 when quantity is above the stock', () => {
    post({ items: [{ productId: 4, quantity: 9 }], customer }).its('status').should('eq', 409);
  });
});
