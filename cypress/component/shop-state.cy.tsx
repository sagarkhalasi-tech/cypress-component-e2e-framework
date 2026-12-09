import { ShopProvider, useShop } from '../../src/state/shop';
import { mouse, monitor } from '../support/fixtures';

// A tiny harness that shows the shop state, so we can test the provider itself.
function Harness() {
  const { cart, total, count, addToCart, changeQuantity, removeFromCart, clearCart } = useShop();
  return (
    <div>
      <p data-cy="count">{count}</p>
      <p data-cy="total">{total}</p>
      <p data-cy="lines">{cart.length}</p>
      <button data-cy="add-mouse" onClick={() => addToCart(mouse)} />
      <button data-cy="add-monitor" onClick={() => addToCart(monitor)} />
      <button data-cy="set-mouse-5" onClick={() => changeQuantity(mouse.id, 5)} />
      <button data-cy="set-mouse-0" onClick={() => changeQuantity(mouse.id, 0)} />
      <button data-cy="remove-monitor" onClick={() => removeFromCart(monitor.id)} />
      <button data-cy="clear" onClick={clearCart} />
    </div>
  );
}

describe('ShopProvider state', { tags: ['@component', '@regression'] }, () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.mount(
      <ShopProvider>
        <Harness />
      </ShopProvider>,
    );
  });

  it('starts empty', () => {
    cy.get('[data-cy=count]').should('have.text', '0');
    cy.get('[data-cy=total]').should('have.text', '0');
  });

  it('merges the same product into one line', () => {
    cy.get('[data-cy=add-mouse]').click().click();
    cy.get('[data-cy=lines]').should('have.text', '1');
    cy.get('[data-cy=count]').should('have.text', '2');
    cy.get('[data-cy=total]').should('have.text', '51');
  });

  it('calculates the total for different products', () => {
    cy.get('[data-cy=add-mouse]').click();
    cy.get('[data-cy=add-monitor]').click();
    cy.get('[data-cy=total]').should('have.text', '244.5');
  });

  it('changes quantity and removes a line when quantity is 0', () => {
    cy.get('[data-cy=add-mouse]').click();
    cy.get('[data-cy=set-mouse-5]').click();
    cy.get('[data-cy=count]').should('have.text', '5');
    cy.get('[data-cy=set-mouse-0]').click();
    cy.get('[data-cy=lines]').should('have.text', '0');
  });

  it('removes and clears lines', () => {
    cy.get('[data-cy=add-mouse]').click();
    cy.get('[data-cy=add-monitor]').click();
    cy.get('[data-cy=remove-monitor]').click();
    cy.get('[data-cy=lines]').should('have.text', '1');
    cy.get('[data-cy=clear]').click();
    cy.get('[data-cy=lines]').should('have.text', '0');
  });

  it('saves the cart in localStorage', () => {
    cy.get('[data-cy=add-mouse]').click();
    cy.window().then((win) => {
      const saved = JSON.parse(win.localStorage.getItem('cart') ?? '[]');
      expect(saved).to.have.length(1);
      expect(saved[0].product.name).to.equal('Wireless Mouse');
    });
  });
});
