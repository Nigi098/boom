import React from 'react';
import { AlertTriangle, LogOut, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  onQuickExit?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      let displayMessage = this.state.message;
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed && typeof parsed.error === 'string') {
          displayMessage = parsed.error;
        }
      } catch {
        // plain error string
      }

      return (
        <div
          role="alert"
          className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex items-center justify-center p-6"
        >
          <div className="max-w-lg w-full bg-[#141417] border border-[#27272e] rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-3 text-[#fca5a5]">
              <AlertTriangle className="w-6 h-6 shrink-0" aria-hidden="true" />
              <h1 className="text-xl font-semibold">Protected Session Notice</h1>
            </div>
            <p className="text-sm text-[#a1a1aa] leading-relaxed">
              Something interrupted this view. Your saved records remain confidential. You can reload
              this view or return to the cycle calendar immediately.
            </p>
            <p className="text-xs font-mono-tabular text-[#d4d4d8] bg-[#09090b] border border-[#27272e] rounded-lg p-3 break-words">
              {displayMessage}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => this.setState({ hasError: false, message: '' })}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#fca5a5] text-[#09090b] font-semibold text-sm flex items-center gap-2 hover:bg-[#f87171] transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Try Again</span>
              </button>
              {this.props.onQuickExit && (
                <button
                  type="button"
                  onClick={() => {
                    this.setState({ hasError: false, message: '' });
                    this.props.onQuickExit?.();
                  }}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#27272e] text-[#f4f4f5] font-semibold text-sm flex items-center gap-2 hover:bg-[#3f3f46] transition-colors"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>Quick Exit to Calendar</span>
                </button>
              )}
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
