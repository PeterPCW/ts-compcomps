import { useState } from 'react';
import {
  createTypedTabs,
  TabProps,
  TabListProps,
  TabPanelProps,
} from '../../src/index';

// ============================================================================
// Demo 1: Settings Tabs (String Enum)
// ============================================================================

type SettingsTab = 'appearance' | 'notifications' | 'security' | 'account';
const SettingsTabs = createTypedTabs<SettingsTab>();

// ============================================================================
// Demo 2: Product Tabs (Number Enum)
// ============================================================================

type ProductTab = 0 | 1 | 2 | 3;
const ProductTabs = createTypedTabs<ProductTab>();

// ============================================================================
// Demo 3: Wizard Steps (String Enum)
// ============================================================================

type WizardStep = 'info' | 'preferences' | 'review' | 'confirm';
const WizardTabs = createTypedTabs<WizardStep>();

// ============================================================================
// Styled Components
// ============================================================================

const StyledTabList: React.FC<TabListProps> = ({ children, ...props }) => (
  <SettingsTabs.TabList
    {...props}
    className={`flex gap-1 border-b border-gray-700 mb-4 ${props.className || ''}`}
  />
);

const StyledTab: React.FC<TabProps<SettingsTab>> = ({ children, ...props }) => (
  <SettingsTabs.Tab
    {...props}
    className={`px-4 py-2 rounded-t-lg border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:text-blue-400 hover:bg-gray-800 transition-all ${props.className || ''}`}
  >
    {children}
  </SettingsTabs.Tab>
);

const StyledTabPanel: React.FC<TabPanelProps<SettingsTab>> = ({ children, ...props }) => (
  <SettingsTabs.TabPanel
    {...props}
    className={`p-4 bg-gray-800 rounded-b-lg ${props.className || ''}`}
  >
    {children}
  </SettingsTabs.TabPanel>
);

export default function TabsDemo() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('appearance');
  const [productTab, setProductTab] = useState<ProductTab>(0);
  const [wizardStep, setWizardStep] = useState<WizardStep>('info');

  return (
    <div className="space-y-12">
      {/* Settings Tabs Demo */}
      <section>
        <h3 className="text-xl font-semibold mb-4">Tabs with String Enum (Settings)</h3>
        <p className="text-gray-400 mb-4">
          SettingsTab type: <code className="text-blue-400">&apos;appearance&apos; | &apos;notifications&apos; | &apos;security&apos; | &apos;account&apos;</code>
        </p>
        
        <SettingsTabs.Tabs value={activeTab} onValueChange={setActiveTab}>
          <StyledTabList aria-label="Settings">
            <StyledTab value="appearance">🔆 Appearance</StyledTab>
            <StyledTab value="notifications">🔔 Notifications</StyledTab>
            <StyledTab value="security">🔒 Security</StyledTab>
            <StyledTab value="account">👤 Account</StyledTab>
          </StyledTabList>
          
          <StyledTabPanel value="appearance">
            <h4 className="font-medium mb-2">Appearance Settings</h4>
            <p className="text-gray-400">
              Customize how the application looks. Choose your theme, font size, and color scheme.
            </p>
            <div className="mt-4 space-y-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span>Dark mode</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span>Compact view</span>
              </label>
            </div>
          </StyledTabPanel>
          
          <StyledTabPanel value="notifications">
            <h4 className="font-medium mb-2">Notification Preferences</h4>
            <p className="text-gray-400">
              Choose what notifications you want to receive and how you want to receive them.
            </p>
            <div className="mt-4 space-y-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span>Email notifications</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span>Push notifications</span>
              </label>
            </div>
          </StyledTabPanel>
          
          <StyledTabPanel value="security">
            <h4 className="font-medium mb-2">Security Settings</h4>
            <p className="text-gray-400">
              Manage your password, two-factor authentication, and login sessions.
            </p>
            <button className="mt-4 px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 transition-colors">
              Enable 2FA
            </button>
          </StyledTabPanel>
          
          <StyledTabPanel value="account">
            <h4 className="font-medium mb-2">Account Settings</h4>
            <p className="text-gray-400">
              Update your profile information and manage your subscription.
            </p>
          </StyledTabPanel>
        </SettingsTabs.Tabs>
        
        <p className="mt-4 text-sm text-gray-500">Current tab: {activeTab}</p>
      </section>

      {/* Product Tabs Demo with Number Enum */}
      <section>
        <h3 className="text-xl font-semibold mb-4">Tabs with Number Enum (Product Details)</h3>
        <p className="text-gray-400 mb-4">
          ProductTab type: <code className="text-blue-400">{0 | 1 | 2 | 3}</code>
        </p>
        
        <ProductTabs.Tabs value={productTab} onValueChange={setProductTab}>
          <ProductTabs.TabList className="flex gap-2 mb-4">
            <ProductTabs.Tab
              value={0}
              className="px-4 py-2 rounded border border-gray-700 data-[state=active]:bg-blue-600 data-[state=active]:border-blue-600"
            >
              Overview
            </ProductTabs.Tab>
            <ProductTabs.Tab
              value={1}
              className="px-4 py-2 rounded border border-gray-700 data-[state=active]:bg-blue-600 data-[state=active]:border-blue-600"
            >
              Features
            </ProductTabs.Tab>
            <ProductTabs.Tab
              value={2}
              className="px-4 py-2 rounded border border-gray-700 data-[state=active]:bg-blue-600 data-[state=active]:border-blue-600"
            >
              Specs
            </ProductTabs.Tab>
            <ProductTabs.Tab
              value={3}
              className="px-4 py-2 rounded border border-gray-700 data-[state=active]:bg-blue-600 data-[state=active]:border-blue-600"
            >
              Reviews
            </ProductTabs.Tab>
          </ProductTabs.TabList>
          
          <div className="p-4 bg-gray-800 rounded-lg">
            {productTab === 0 && <p>Product overview and introduction content.</p>}
            {productTab === 1 && <p>Feature list and detailed descriptions.</p>}
            {productTab === 2 && <p>Technical specifications and requirements.</p>}
            {productTab === 3 && <p>Customer reviews and ratings.</p>}
          </div>
        </ProductTabs.Tabs>
        
        <p className="mt-4 text-sm text-gray-500">Current tab index: {productTab}</p>
      </section>

      {/* Wizard Tabs Demo */}
      <section>
        <h3 className="text-xl font-semibold mb-4">Tabs as Wizard Steps</h3>
        <p className="text-gray-400 mb-4">
          WizardStep type: <code className="text-blue-400">&apos;info&apos; | &apos;preferences&apos; | &apos;review&apos; | &apos;confirm&apos;</code>
        </p>
        
        <WizardTabs.Tabs value={wizardStep} onValueChange={setWizardStep}>
          <WizardTabs.TabList className="flex items-center gap-2 mb-6">
            {(['info', 'preferences', 'review', 'confirm'] as WizardStep[]).map((step, index) => (
              <>
                <WizardTabs.Tab
                  key={step}
                  value={step}
                  className={`px-4 py-2 rounded ${
                    wizardStep === step
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800 text-gray-400'
                  }`}
                >
                  {index + 1}. {step.charAt(0).toUpperCase() + step.slice(1)}
                </WizardTabs.Tab>
                {index < 3 && <span className="text-gray-600">→</span>}
              </>
            ))}
          </WizardTabs.TabList>
          
          <WizardTabs.TabPanel value="info">
            <div className="space-y-4">
              <h4 className="font-medium">Step 1: Personal Information</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">First Name</label>
                  <input type="text" className="w-full p-2 bg-gray-700 rounded" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Last Name</label>
                  <input type="text" className="w-full p-2 bg-gray-700 rounded" placeholder="Doe" />
                </div>
              </div>
            </div>
          </WizardTabs.TabPanel>
          
          <WizardTabs.TabPanel value="preferences">
            <div className="space-y-4">
              <h4 className="font-medium">Step 2: Your Preferences</h4>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span>Subscribe to newsletter</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span>Enable notifications</span>
              </label>
            </div>
          </WizardTabs.TabPanel>
          
          <WizardTabs.TabPanel value="review">
            <div className="space-y-4">
              <h4 className="font-medium">Step 3: Review Your Information</h4>
              <div className="p-4 bg-gray-700 rounded">
                <p>Please review your details before confirming.</p>
              </div>
            </div>
          </WizardTabs.TabPanel>
          
          <WizardTabs.TabPanel value="confirm">
            <div className="space-y-4 text-center">
              <h4 className="font-medium">Step 4: Confirmation</h4>
              <p>Everything looks good! Click the button below to complete.</p>
              <button className="px-6 py-3 bg-green-600 rounded hover:bg-green-700 transition-colors font-medium">
                Complete Setup
              </button>
            </div>
          </WizardTabs.TabPanel>
        </WizardTabs.Tabs>
        
        <p className="mt-4 text-sm text-gray-500">Current step: {wizardStep}</p>
      </section>
    </div>
  );
}
