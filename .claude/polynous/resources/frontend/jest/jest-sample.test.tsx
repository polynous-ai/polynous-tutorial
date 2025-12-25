import { render } from '@testing-library/react';

function TestComponent() {
  return <div>Hello React</div>;
}

describe('React Component Test', () => {
  it('should render component', () => {
    const { getByText } = render(<TestComponent />);
    expect(getByText('Hello React')).toBeTruthy();
  });
});