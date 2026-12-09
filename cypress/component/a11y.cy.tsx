import 'cypress-axe';
import { LoginForm } from '../../src/components/LoginForm';
import { ProductCard } from '../../src/components/ProductCard';
import { CheckoutForm } from '../../src/components/CheckoutForm';
import { mouse } from '../support/fixtures';
import { logViolations } from '../support/a11y';

// Component level accessibility checks with cypress-axe.
describe('Component accessibility (axe)', { tags: ['@a11y', '@component'] }, () => {
  const check = () => {
    cy.injectAxe();
    cy.checkA11y('[data-cy-root]', { includedImpacts: ['critical', 'serious'] }, logViolations);
  };

  it('LoginForm has no serious violations', () => {
    cy.mount(<LoginForm onSubmit={cy.stub()} />);
    check();
  });

  it('LoginForm with an error has no serious violations', () => {
    cy.mount(<LoginForm onSubmit={cy.stub()} error="Invalid email or password" />);
    check();
  });

  it('ProductCard has no serious violations', () => {
    cy.mount(
      <ul>
        <ProductCard product={mouse} onAdd={cy.stub()} />
      </ul>,
    );
    check();
  });

  it('CheckoutForm has no serious violations', () => {
    cy.mount(<CheckoutForm onSubmit={cy.stub()} />);
    check();
  });
});
