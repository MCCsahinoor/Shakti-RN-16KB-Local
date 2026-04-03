import React, { Component, ReactNode } from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView, Alert } from 'react-native';
import LottieView from 'lottie-react-native';
import { Colors, Fonts } from '../theme/theme';
import CustomButtons from './AllInputs/CustomButtons';

interface ErrorBoundaryProps {
    children: ReactNode;
    fallback?: ReactNode;
    onError?: (error: Error, errorInfo: any) => void;
    showErrorDetails?: boolean;
}

interface ErrorBoundaryState {
    hasError: boolean;
    error?: Error;
    errorInfo?: any;
    retryCount: number;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    private maxRetries = 3;
    private retryTimeout: NodeJS.Timeout | null = null;

    state: ErrorBoundaryState = {
        hasError: false,
        error: undefined,
        errorInfo: undefined,
        retryCount: 0,
    };

    static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
        // console.log('Error caught in getDerivedStateFromError:', error);
        return {
            hasError: true,
            error
        };
    }

    componentDidCatch(error: Error, errorInfo: any) {
        // console.error('Error caught in componentDidCatch:', error);
        // console.error('Error info:', errorInfo);
        // console.error('Component stack:', errorInfo.componentStack);


        this.setState({ errorInfo });
        if (this.props.onError) {
            this.props.onError(error, errorInfo);
        }
        this.logErrorToService(error, errorInfo);
    }

    private logErrorToService = (error: Error, errorInfo: any) => {
        const errorData = {
            message: error.message,
            stack: error.stack,
            componentStack: errorInfo.componentStack,
            timestamp: new Date().toISOString(),
            userAgent: 'Shakti Mobile App - React Native',
            retryCount: this.state.retryCount,
        };

        console.log('Error logged to service:', errorData);

        // Example: Send to your backend
        // fetch('/api/errors', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(errorData)
        // }).catch(console.error);
    };

    handleReset = () => {
        this.setState({
            hasError: false,
            error: undefined,
            errorInfo: undefined,
            retryCount: 0
        });
    };

    handleRetry = () => {
        if (this.state.retryCount < this.maxRetries) {
            this.setState(prevState => ({
                retryCount: prevState.retryCount + 1
            }));
            if (this.retryTimeout) {
                clearTimeout(this.retryTimeout);
            }
            this.retryTimeout = setTimeout(() => {
                this.handleReset();
            }, 1000);
        } else {
            Alert.alert(
                'Maximum Retries Reached',
                'Unable to recover from this error. Please restart the app.',
                [{ text: 'OK' }]
            );
        }
    };

    componentWillUnmount() {
        if (this.retryTimeout) {
            clearTimeout(this.retryTimeout);
        }
    }

    render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }

            return (
                <ScrollView
                    style={styles.scrollContainer}
                    contentContainerStyle={styles.container}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.contentContainer}>
                        <LottieView
                            source={{ uri: 'https://bpilmobile.bergerindia.com/VIRTUAL_DOCS/SUVIDHA_API/Application/Application_Image/lotty/error.json' }}
                            style={styles.animation}
                            autoPlay
                            loop
                        />

                        <Text style={styles.errorTitle}>Oops! Something went wrong</Text>
                        <Text style={styles.errorSubtitle}>
                            We're sorry for the inconvenience. Our team has been notified.
                        </Text>

                        {this.props.showErrorDetails && this.state.error && (
                            <View style={styles.errorDetailsContainer}>
                                <Text style={styles.errorDetailsTitle}>Error Details:</Text>
                                <Text style={styles.errorDetails}>
                                    {this.state.error.message || this.state.error.toString()}
                                </Text>
                                {this.state.error.stack && (
                                    <Text style={styles.errorStack}>
                                        {this.state.error.stack}
                                    </Text>
                                )}
                            </View>
                        )}

                        {this.state.retryCount > 0 && (
                            <Text style={styles.retryCount}>
                                Retry attempt: {this.state.retryCount}/{this.maxRetries}
                            </Text>
                        )}

                        <View style={styles.buttonContainer}>
                            <View style={styles.buttonWrapper}>
                                <CustomButtons
                                    title="Try Again"
                                    onPress={this.handleRetry}
                                    isAPICall={false}
                                    disabled={this.state.retryCount >= this.maxRetries}
                                    radius={8}
                                    fontSize={12}
                                    paddingVertical={10}
                                    paddingHorizontal={24}
                                    type='Flat'
                                    bgColor={this.state.retryCount >= this.maxRetries ? Colors.color_gray : Colors.primary_shades_bg}
                                    fontFamily={Fonts.PoppinsMedium}
                                />
                            </View>

                            <View style={styles.buttonWrapper}>
                                <CustomButtons
                                    title="Restart App"
                                    onPress={this.handleReset}
                                    isAPICall={false}
                                    disabled={false}
                                    radius={8}
                                    fontSize={12}
                                    paddingVertical={10}
                                    paddingHorizontal={24}
                                    type='Flat'
                                    bgColor={Colors.color_medium_green}
                                    fontFamily={Fonts.PoppinsMedium}
                                />
                            </View>
                        </View>

                        <Text style={styles.helpText}>
                            If this problem persists, please contact support.
                        </Text>
                    </View>
                </ScrollView>
            );
        }

        return this.props.children;
    }
}

const styles = StyleSheet.create({
    scrollContainer: {
        flex: 1,
        backgroundColor: Colors.full_white,
    },
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 40,
        minHeight: Dimensions.get('window').height,
    },
    contentContainer: {
        alignItems: 'center',
        maxWidth: 400,
        width: '100%',
    },
    animation: {
        width: 150,
        height: 150,
        marginBottom: 0,
    },
    errorTitle: {
        fontSize: 20,
        fontFamily: Fonts.PoppinsBold,
        color: Colors.color_black,
        textAlign: 'center',
        marginBottom: 5,
    },
    errorSubtitle: {
        fontSize: 13,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.color_dark_gray,
        textAlign: 'center',
        marginBottom: 15,
        lineHeight: 24,
    },
    errorDetailsContainer: {
        backgroundColor: Colors.color_light_gray,
        borderRadius: 8,
        padding: 16,
        marginBottom: 20,
        width: '100%',
    },
    errorDetailsTitle: {
        fontSize: 14,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.color_black,
        marginBottom: 8,
    },
    errorDetails: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.color_red,
        marginBottom: 8,
        lineHeight: 18,
    },
    errorStack: {
        fontSize: 10,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.color_dark_gray,
        lineHeight: 16,
    },
    retryCount: {
        fontSize: 14,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.color_dark_gray,
        marginBottom: 20,
        textAlign: 'center',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: 20,
        gap: 12,
    },
    buttonWrapper: {
        flex: 1,
    },
    helpText: {
        fontSize: 12,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.color_dark_gray,
        textAlign: 'center',
        lineHeight: 18,
    },
});

export default ErrorBoundary;