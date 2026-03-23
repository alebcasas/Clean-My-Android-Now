import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/auth/AuthProvider';
import { TrialProvider } from './src/trial/TrialProvider';
import { BillingProvider } from './src/billing/BillingProvider';
import { RootNavigator } from './src/navigation/RootNavigator';
import { StatusBar } from 'expo-status-bar';
import * as NavigationBar from 'expo-navigation-bar';
import { Platform } from 'react-native';

import { LanguageProvider } from './src/localization/LanguageProvider';

export default function App() {
    useEffect(() => {
        if (Platform.OS === 'android') {
            // Ocultar barra de navegación de Android (botones inferiores)
            NavigationBar.setVisibilityAsync('hidden');
            // Modo inmersivo: los bordes aparecen solo al deslizar y se ocultan solos
            NavigationBar.setBehaviorAsync('overlay-swipe');
        }
    }, []);

    return (
        <SafeAreaProvider>
            <LanguageProvider>
                <AuthProvider>
                    <TrialProvider>
                        <BillingProvider>
                            <RootNavigator />
                            <StatusBar style="light" hidden={true} />
                        </BillingProvider>
                    </TrialProvider>
                </AuthProvider>
            </LanguageProvider>
        </SafeAreaProvider>
    );
}


