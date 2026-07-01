import { Component, ErrorInfo, ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled app error:', error, info.componentStack);
  }

  private handleRetry = () => {
    this.setState({ hasError: false, message: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <View className="flex-1 items-center justify-center bg-surface px-6">
          <Text className="font-display text-2xl font-bold text-brand">Something went wrong</Text>
          <Text className="mt-3 text-center text-base text-ink-muted">
            {this.state.message || 'An unexpected error occurred. Please try again.'}
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Retry loading the app"
            onPress={this.handleRetry}
            className="mt-8 rounded-full bg-brand px-8 py-4"
          >
            <Text className="font-display text-base font-semibold text-white">Try Again</Text>
          </Pressable>
        </View>
      );
    }

    return this.props.children;
  }
}
