import { Component } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  errorMessage: string | null;
}

class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { errorMessage: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { errorMessage: error?.message || 'Unexpected error' };
  }

  render() {
    if (this.state.errorMessage) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            fontFamily: 'system-ui, sans-serif',
            background: '#f3f3f0',
            color: '#18181b',
          }}
        >
          <div
            style={{
              maxWidth: '420px',
              width: '100%',
              background: '#fff',
              border: '1px solid #e3e3de',
              borderRadius: '16px',
              padding: '24px',
              textAlign: 'center',
            }}
          >
            <p style={{ fontWeight: 600, marginBottom: '8px' }}>Passdrop failed to load</p>
            <p style={{ fontSize: '13px', color: '#6e6e68', wordBreak: 'break-word' }}>
              {this.state.errorMessage}
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
}
