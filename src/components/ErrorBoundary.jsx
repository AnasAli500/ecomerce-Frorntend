import React from 'react';
import { AlertTriangle, RefreshCw, LogIn, Trash2 } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      showDetails: false,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error('[ErrorBoundary caught an error]:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleClearCacheAndReload = () => {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch (e) {
      console.warn('Could not clear storage:', e);
    }
    window.location.href = '/login';
  };

  handleGoLogin = () => {
    window.location.href = '/login';
  };

  render() {
    if (this.state.hasError) {
      const errorMessage = this.state.error?.message || 'An unexpected application error occurred.';

      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4 text-slate-100 font-sans selection:bg-brand-500 selection:text-white">
          <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="flex items-center gap-3 text-rose-500 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/10 border border-rose-500/20">
                <AlertTriangle size={26} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Something went wrong</h1>
                <p className="text-xs text-slate-400">JILE Electronics Application Error</p>
              </div>
            </div>

            <div className="mb-6 rounded-xl border border-rose-500/20 bg-rose-950/30 p-3.5 text-sm text-rose-300">
              <p className="font-medium">{errorMessage}</p>
            </div>

            <p className="mb-6 text-xs text-slate-400 leading-relaxed">
              The application encountered an unexpected runtime error. You can try refreshing the page, or clearing your local cache if the issue persists.
            </p>

            <div className="flex flex-col sm:flex-row gap-2.5 mb-6">
              <button
                type="button"
                onClick={this.handleReload}
                className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 hover:bg-brand-500 transition-colors"
              >
                <RefreshCw size={16} />
                <span>Reload Page</span>
              </button>
              <button
                type="button"
                onClick={this.handleGoLogin}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-700 transition-colors"
              >
                <LogIn size={16} />
                <span>Login</span>
              </button>
              <button
                type="button"
                onClick={this.handleClearCacheAndReload}
                title="Clears saved session tokens and stored user data"
                className="flex items-center justify-center gap-2 rounded-xl border border-rose-900/50 bg-rose-950/20 px-4 py-2.5 text-sm font-semibold text-rose-300 hover:bg-rose-900/30 transition-colors"
              >
                <Trash2 size={16} />
                <span>Reset Cache</span>
              </button>
            </div>

            <div className="border-t border-slate-800/80 pt-4">
              <button
                type="button"
                onClick={() => this.setState((prev) => ({ showDetails: !prev.showDetails }))}
                className="text-xs font-medium text-slate-400 hover:text-slate-200 transition-colors underline"
              >
                {this.state.showDetails ? 'Hide technical details' : 'Show technical details'}
              </button>

              {this.state.showDetails && (
                <div className="mt-3 max-h-48 overflow-auto rounded-lg bg-slate-950 p-3 text-[11px] font-mono text-slate-400 border border-slate-800">
                  <p className="font-semibold text-rose-400 mb-1">{this.state.error?.stack || errorMessage}</p>
                  {this.state.errorInfo?.componentStack && (
                    <pre className="whitespace-pre-wrap text-slate-500">{this.state.errorInfo.componentStack}</pre>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
