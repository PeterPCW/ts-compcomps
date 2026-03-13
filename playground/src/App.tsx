import { useState } from 'react';
import RadioGroupDemo from './RadioGroupDemo';
import TabsDemo from './TabsDemo';
import SegmentedControlDemo from './SegmentedControlDemo';
import StepperDemo from './StepperDemo';
import TypePlayground from './TypePlayground';
import ErrorDemo from './ErrorDemo';
import AccessibilityPanel from './AccessibilityPanel';

// Import the compound components from the library
import {
  createTypedRadioGroup,
  createTypedTabs,
  createTypedSegmentedControl,
  createTypedStepper,
} from '../../src/index';

// Create typed component factories
const StatusRadio = createTypedRadioGroup<'draft' | 'published' | 'archived'>();
const SettingsTabs = createTypedTabs<'appearance' | 'notifications' | 'security'>();
const ViewMode = createTypedSegmentedControl<'list' | 'grid' | 'compact'>();
const NumberStepper = createTypedStepper<number>();

function App() {
  const [activeDemo, setActiveDemo] = useState<'radio' | 'tabs' | 'segmented' | 'stepper' | 'types' | 'errors' | 'a11y'>('radio');

  const demoLabels: Record<string, string> = {
    radio: 'RadioGroup',
    tabs: 'Tabs',
    segmented: 'Segmented',
    stepper: 'Stepper',
    types: 'Type Safety',
    errors: 'Error Handling',
    a11y: 'Accessibility',
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Type-Safe Compound Components</h1>
        <p className="text-gray-400">
          Playground demonstrating compile-time type safety for compound components
        </p>
      </header>

      {/* Demo Navigation */}
      <nav className="flex gap-2 mb-8 flex-wrap">
        {(['radio', 'tabs', 'segmented', 'stepper', 'types', 'errors', 'a11y'] as const).map((demo) => (
          <button
            key={demo}
            onClick={() => setActiveDemo(demo)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeDemo === demo
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            {demoLabels[demo]}
          </button>
        ))}
      </nav>

      {/* Live Examples Section */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Live Examples (Try changing types!)</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* RadioGroup Example */}
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-medium mb-4">Status RadioGroup</h3>
            <StatusRadio.RadioGroup
              value="draft"
              onValueChange={(val) => console.log('Selected:', val)}
              className="flex flex-col gap-3"
            >
              <div className="flex items-center gap-3">
                <StatusRadio.RadioItem
                  value="draft"
                  className="w-5 h-5 rounded-full border-2 border-gray-500 data-[state=checked]:border-blue-500"
                >
                  <StatusRadio.RadioIndicator className="w-3 h-3 rounded-full bg-blue-500 block" />
                </StatusRadio.RadioItem>
                <StatusRadio.RadioLabel>Draft</StatusRadio.RadioLabel>
              </div>
              <div className="flex items-center gap-3">
                <StatusRadio.RadioItem
                  value="published"
                  className="w-5 h-5 rounded-full border-2 border-gray-500 data-[state=checked]:border-blue-500"
                >
                  <StatusRadio.RadioIndicator className="w-3 h-3 rounded-full bg-blue-500 block" />
                </StatusRadio.RadioItem>
                <StatusRadio.RadioLabel>Published</StatusRadio.RadioLabel>
              </div>
              <div className="flex items-center gap-3">
                <StatusRadio.RadioItem
                  value="archived"
                  className="w-5 h-5 rounded-full border-2 border-gray-500 data-[state=checked]:border-blue-500"
                >
                  <StatusRadio.RadioIndicator className="w-3 h-3 rounded-full bg-blue-500 block" />
                </StatusRadio.RadioItem>
                <StatusRadio.RadioLabel>Archived</StatusRadio.RadioLabel>
              </div>
            </StatusRadio.RadioGroup>
          </div>

          {/* Tabs Example */}
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-medium mb-4">Settings Tabs</h3>
            <SettingsTabs.Tabs defaultValue="appearance">
              <SettingsTabs.TabList className="flex border-b border-gray-700 mb-4">
                <SettingsTabs.Tab
                  value="appearance"
                  className="px-4 py-2 border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:text-blue-400"
                >
                  Appearance
                </SettingsTabs.Tab>
                <SettingsTabs.Tab
                  value="notifications"
                  className="px-4 py-2 border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:text-blue-400"
                >
                  Notifications
                </SettingsTabs.Tab>
                <SettingsTabs.Tab
                  value="security"
                  className="px-4 py-2 border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:text-blue-400"
                >
                  Security
                </SettingsTabs.Tab>
              </SettingsTabs.TabList>
              <SettingsTabs.TabPanel value="appearance">
                <p className="text-gray-400">Customize the look and feel of your app.</p>
              </SettingsTabs.TabPanel>
              <SettingsTabs.TabPanel value="notifications">
                <p className="text-gray-400">Manage your notification preferences.</p>
              </SettingsTabs.TabPanel>
              <SettingsTabs.TabPanel value="security">
                <p className="text-gray-400">Configure security settings and permissions.</p>
              </SettingsTabs.TabPanel>
            </SettingsTabs.Tabs>
          </div>

          {/* SegmentedControl Example */}
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-medium mb-4">View Mode Selector</h3>
            <ViewMode.SegmentedControl className="flex bg-gray-700 rounded-lg p-1">
              <ViewMode.SegmentedControlItem
                value="list"
                className="px-4 py-2 rounded data-[state=on]:bg-gray-600 data-[state=on]:text-white data-[disabled]:opacity-50"
              >
                List
              </ViewMode.SegmentedControlItem>
              <ViewMode.SegmentedControlItem
                value="grid"
                className="px-4 py-2 rounded data-[state=on]:bg-gray-600 data-[state=on]:text-white data-[disabled]:opacity-50"
              >
                Grid
              </ViewMode.SegmentedControlItem>
              <ViewMode.SegmentedControlItem
                value="compact"
                className="px-4 py-2 rounded data-[state=on]:bg-gray-600 data-[state=on]:text-white data-[disabled]:opacity-50"
              >
                Compact
              </ViewMode.SegmentedControlItem>
            </ViewMode.SegmentedControl>
          </div>

          {/* Stepper Example */}
          <div className="bg-gray-800 rounded-xl p-6">
            <h3 className="text-lg font-medium mb-4">Quantity Stepper</h3>
            <NumberStepper.Stepper value={1} min={1} max={10} step={1}>
              <div className="flex items-center gap-4">
                <NumberStepper.StepperPrevious className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600 disabled:opacity-50">
                  −
                </NumberStepper.StepperPrevious>
                <NumberStepper.StepperItem
                  value={1}
                  className="w-10 h-10 flex items-center justify-center bg-gray-700 rounded"
                >
                  1
                </NumberStepper.StepperItem>
                <NumberStepper.StepperItem
                  value={2}
                  className="w-10 h-10 flex items-center justify-center bg-gray-700 rounded"
                >
                  2
                </NumberStepper.StepperItem>
                <NumberStepper.StepperItem
                  value={3}
                  className="w-10 h-10 flex items-center justify-center bg-gray-700 rounded"
                >
                  3
                </NumberStepper.StepperItem>
                <NumberStepper.StepperNext className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600 disabled:opacity-50">
                  +
                </NumberStepper.StepperNext>
              </div>
            </NumberStepper.Stepper>
          </div>
        </div>
      </section>

      {/* Demo Components */}
      {activeDemo === 'radio' && <RadioGroupDemo />}
      {activeDemo === 'tabs' && <TabsDemo />}
      {activeDemo === 'segmented' && <SegmentedControlDemo />}
      {activeDemo === 'stepper' && <StepperDemo />}
      {activeDemo === 'types' && <TypePlayground />}
      {activeDemo === 'errors' && <ErrorDemo />}
      {activeDemo === 'a11y' && <AccessibilityPanel />}
    </div>
  );
}

export default App;
