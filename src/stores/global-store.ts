import { create } from 'zustand';
import { createJSONStorage, devtools, persist } from 'zustand/middleware';
import {
    defaultAddEmployeeState,
    defaultAuthState,
    defaultForgotPasswordState,
    defaultSignupState,
    defaultUserSessionState,
    defaultVerifyEmailState,
} from './store-defaultState';
import {
    AddEmployeeTypes,
    AuthTypes,
    ForgotPasswordTypes,
    SignupTypes,
    UserSessionTypes,
    VerifyEmailTypes
} from './store.types';

// Define actions dynamically
type StateKeys =
    | 'authState'
    | 'signupState'
    | 'forgotPasswordState'
    | 'verifyEmailState'
    | 'addEmployeeState'
    | 'userSessionState'

export type Actions = {
    updateState: <K extends StateKeys>(
        key: K,
        updatedFields: Partial<GlobalStore[K]>
    ) => void;
    resetState: <K extends StateKeys>(key: K) => void;
};

export type GlobalStore = {
    authState: AuthTypes;
    signupState: SignupTypes;
    forgotPasswordState: ForgotPasswordTypes;
    verifyEmailState: VerifyEmailTypes;
    addEmployeeState: AddEmployeeTypes;
    userSessionState: UserSessionTypes;
} & Actions;

export const useGlobalStore = create<GlobalStore>()(
    devtools(
        persist(
            (set) => ({
                // Default states
                authState: defaultAuthState,
                signupState: defaultSignupState,
                forgotPasswordState: defaultForgotPasswordState,
                verifyEmailState: defaultVerifyEmailState,
                addEmployeeState: defaultAddEmployeeState,
                userSessionState: defaultUserSessionState,

                // Actions
                updateState: (key, updatedFields) =>
                    set((state) => ({
                        ...state,
                        [key]: { ...state[key], ...updatedFields },
                    })),

                resetState: (key) =>
                    set((state) => {
                        const defaultStates = {
                            authState: defaultAuthState,
                            signupState: defaultSignupState,
                            forgotPasswordState: defaultForgotPasswordState,
                            verifyEmailState: defaultVerifyEmailState,
                            addEmployeeState: defaultAddEmployeeState,
                            userSessionState: defaultUserSessionState,
                        };
                        return {
                            ...state,
                            [key]: defaultStates[key],
                        };
                    }),
            }),
            {
                name: 'global-store',
                storage: createJSONStorage(() => sessionStorage),
                partialize: (state) => ({
                    // authState: state.authState,
                    // signupState: state.signupState,
                    // forgotPasswordState: state.forgotPasswordState,
                    // verifyEmailState: state.verifyEmailState,
                    addEmployeeState: state.addEmployeeState,
                }),
            }
        )
    )
);