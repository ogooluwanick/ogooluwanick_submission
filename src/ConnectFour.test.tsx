import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import ConnectFour from './ConnectFour';

// check if the component renders without crashing
describe('ConnectFour Component', () => {
  it('should render without crashing', () => {
    render(<ConnectFour />);
    // Basic smoke test - if this passes, the component renders
    expect(document.body).toBeInTheDocument();
  });

  it('should contain the game title', () => {
    render(<ConnectFour />);
    // find the title text in the rendered component
    const titleElements = document.querySelectorAll('*');
    let foundTitle = false;
    titleElements.forEach(el => {
      if (el.textContent?.includes('Connect Four')) {
        foundTitle = true;
      }
    });
    expect(foundTitle).toBe(true);
  });

  it('should show player turn indicator', () => {
    render(<ConnectFour />);
    // check player turn text
    const titleElements = document.querySelectorAll('*');
    let foundTurn = false;
    titleElements.forEach(el => {
      if (el.textContent?.includes('Turn:') || el.textContent?.includes('Red')) {
        foundTurn = true;
      }
    });
    expect(foundTurn).toBe(true);
  });

  it('should show reset button', () => {
    render(<ConnectFour />);
    // find reset button
    const titleElements = document.querySelectorAll('*');
    let foundReset = false;
    titleElements.forEach(el => {
      if (el.textContent?.includes('Reset') || el.textContent?.includes('New Game')) {
        foundReset = true;
      }
    });
    expect(foundReset).toBe(true);
  });

  it('should show theme toggle buttons', () => {
    render(<ConnectFour />);
    // find theme buttons
    const titleElements = document.querySelectorAll('*');
    let foundPurple = false;
    let foundGreen = false;
    titleElements.forEach(el => {
      if (el.textContent?.includes('Purple')) {
        foundPurple = true;
      }
      if (el.textContent?.includes('Green')) {
        foundGreen = true;
      }
    });
    expect(foundPurple).toBe(true);
    expect(foundGreen).toBe(true);
  });
});