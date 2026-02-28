import styled from 'styled-components';

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.25rem;
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: #94a3b8;
`;

export const EmptyIcon = styled.div`
  font-size: 3.5rem;
  margin-bottom: 1rem;
`;

export const EmptyText = styled.p`
  font-size: 1.0625rem;
  font-weight: 500;
  margin: 0;
`;

export const EmptySubText = styled.p`
  font-size: 0.875rem;
  margin: 0.375rem 0 0;
`;
