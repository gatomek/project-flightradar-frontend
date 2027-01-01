import {Component, type ErrorInfo, type ReactNode} from 'react';

// https://chanugatharindu1995.medium.com/error-boundary-in-react-typescript-applications-fd8aa308b0cb

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
    state: State = {hasError: false};

    static getDerivedStateFromError(): State {
        return {hasError: true};
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        console.error('Caught by ErrorBoundary:', error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                this.props.fallback ?? (
                    <div style={{padding: '1rem', backgroundColor: '#ffeeee', color: '#cc0000', height: '100%'}}>
                        <h2>Something went wrong.</h2>
                        <p>Please refresh the page or contact support.</p>
                    </div>
                )
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
