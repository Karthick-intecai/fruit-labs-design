import Dashboard from './dashboard';
import AiChat from './ai-chat';
import SignIn from './sign-in';
import Settings from './settings';
import Pricing from './pricing';
import Onboarding from './onboarding';

export const templates: Record<string, React.ComponentType> = {
  'dashboard': Dashboard,
  'ai-chat': AiChat,
  'sign-in': SignIn,
  'settings': Settings,
  'pricing': Pricing,
  'onboarding': Onboarding,
};
