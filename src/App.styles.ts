import styled, { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, sans-serif;
    background: #f1f5f9;
    color: #1e293b;
    min-height: 100vh;
  }
`;

export const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

export const Header = styled.header`
  background: #4f46e5;
  color: #ffffff;
  padding: 1.25rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 8px rgba(79, 70, 229, 0.3);
`;

export const AppTitle = styled.h1`
  font-size: 1.375rem;
  font-weight: 700;
  letter-spacing: -0.01em;
`;

export const AddButton = styled.button`
  padding: 0.625rem 1.25rem;
  background: #ffffff;
  color: #4f46e5;
  border: none;
  border-radius: 8px;
  font-size: 0.9375rem;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.375rem;
  transition: background 0.15s, transform 0.1s;

  &:hover {
    background: #e0e7ff;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const Main = styled.main`
  flex: 1;
  padding: 2rem;
  max-width: 1100px;
  width: 100%;
  margin: 0 auto;
`;
