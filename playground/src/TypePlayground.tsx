import { useState } from 'react';
import { createTypedRadioGroup, createTypedTabs, createTypedSegmentedControl } from '../../src/index';

// Create typed components
const StatusRadio = createTypedRadioGroup<'draft' | 'published' | 'archived'>();
const SettingsTabs = createTypedTabs<'profile' | 'account' | 'privacy'>();
const ViewMode = createTypedSegmentedControl<'visual' | 'code' | 'split'>();

// Type-safe examples that should work
const VALID_EXAMPLES = [
  {
    title: 'Valid: String Enum',
    code: `type Status = 'draft' | 'published' | 'archived';
const StatusRadio = createTypedRadioGroup<Status>();

<StatusRadio.RadioItem value="draft" /> // ✅ Valid`,
  },
  {
    title: 'Valid: Controlled Value',
    code: `const [value, setValue] = useState<'draft'>('draft');
<StatusRadio.RadioGroup value={value} /> // ✅ Type matches`,
  },
];

// Type error examples - these would cause compile errors
const ERROR_EXAMPLES = [
  {
    title: 'Error: Invalid Value Type',
    code: `<StatusRadio.RadioItem value={123} />
// ❌ Type 'number' is not assignable to type 'Status'`,
  },
  {
    title: 'Error: Missing Union Member',
    code: `<StatusRadio.RadioItem value="unknown" />
// ❌ Type '"unknown"' is not assignable to type 'Status'`,
  },
];

export default function TypePlayground() {
  const [selectedTab, setSelectedTab] = useState<'visual' | 'code'>('visual');

  return (
    <div className="space-y-8">
      {/* Interactive Demo */}
      <section className="bg-gray-800 rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Interactive Type Demo</h2>
        <p className="text-gray-400 mb-6">
          Try changing values below - invalid types will show type errors in your editor
        </p>

        <div className="flex gap-4 mb-6">
          <ViewMode.SegmentedControl
            value={selectedTab}
            onValueChange={(v) => setSelectedTab(v as 'visual' | 'code')}
            className="flex bg-gray-700 rounded-lg p-1"
          >
            <ViewMode.SegmentedControlItem
              value="visual"
              className="px-4 py-2 rounded data-[state=on]:bg-blue-600"
            >
              Visual
            </ViewMode.SegmentedControlItem>
            <ViewMode.SegmentedControlItem
              value="code"
              className="px-4 py-2 rounded data-[state=on]:bg-blue-600"
            >
              Code
            </ViewMode.SegmentedControlItem>
          </ViewMode.SegmentedControl>
        </div>

        {selectedTab === 'visual' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-3">RadioGroup (Status)</h3>
              <StatusRadio.RadioGroup
                value="draft"
                onValueChange={(v) => console.log(v)}
                className="flex gap-4"
              >
                <div className="flex items-center gap-2">
                  <StatusRadio.RadioItem value="draft" className="w-4 h-4">
                    <StatusRadio.RadioIndicator />
                  </StatusRadio.RadioItem>
                  <StatusRadio.RadioLabel className="text-sm">Draft</StatusRadio.RadioLabel>
                </div>
                <div className="flex items-center gap-2">
                  <StatusRadio.RadioItem value="published" className="w-4 h-4">
                    <StatusRadio.RadioIndicator />
                  </StatusRadio.RadioItem>
                  <StatusRadio.RadioLabel className="text-sm">Published</StatusRadio.RadioLabel>
                </div>
                <div className="flex items-center gap-2">
                  <StatusRadio.RadioItem value="archived" className="w-4 h-4">
                    <StatusRadio.RadioIndicator />
                  </StatusRadio.RadioItem>
                  <StatusRadio.RadioLabel className="text-sm">Archived</StatusRadio.RadioLabel>
                </div>
              </StatusRadio.RadioGroup>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-400 mb-3">Tabs (Settings)</h3>
              <SettingsTabs.Tabs defaultValue="profile" className="space-y-4">
                <SettingsTabs.TabList className="flex gap-2 border-b border-gray-700 pb-2">
                  <SettingsTabs.Tab value="profile" className="px-3 py-1 text-sm">
                    Profile
                  </SettingsTabs.Tab>
                  <SettingsTabs.Tab value="account" className="px-3 py-1 text-sm">
                    Account
                  </SettingsTabs.Tab>
                  <SettingsTabs.Tab value="privacy" className="px-3 py-1 text-sm">
                    Privacy
                  </SettingsTabs.Tab>
                </SettingsTabs.TabList>
              </SettingsTabs.Tabs>
            </div>
          </div>
        )}

        {selectedTab === 'code' && (
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-green-400">Valid Examples</h3>
            {VALID_EXAMPLES.map((example, i) => (
              <div key={i} className="bg-gray-900 rounded-lg p-4">
                <h4 className="text-sm font-medium mb-2">{example.title}</h4>
                <pre className="text-xs text-gray-300 overflow-x-auto">
                  <code>{example.code}</code>
                </pre>
              </div>
            ))}

            <h3 className="text-sm font-medium text-red-400 pt-4">Invalid Examples (Compile Errors)</h3>
            {ERROR_EXAMPLES.map((example, i) => (
              <div key={i} className="bg-gray-900 rounded-lg p-4 border-l-2 border-red-500">
                <h4 className="text-sm font-medium mb-2">{example.title}</h4>
                <pre className="text-xs text-gray-300 overflow-x-auto">
                  <code>{example.code}</code>
                </pre>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* TypeScript Error Demo */}
      <section className="bg-gray-800 rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">How Type Safety Works</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-green-400 font-medium">Without ts-compcomps:</h3>
            <pre className="bg-gray-900 p-4 rounded-lg text-sm text-gray-300">
{`<RadioItem value="draft" />
<RadioItem value={123} /> // ❌ Runtime bug!`}
            </pre>
            <p className="text-gray-400 text-sm">
              TypeScript is silent because the value prop is typed as <code>string | number</code>
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-green-400 font-medium">With ts-compcomps:</h3>
            <pre className="bg-gray-900 p-4 rounded-lg text-sm text-gray-300">
{`<StatusRadio.RadioItem value="draft" /> // ✅
<StatusRadio.RadioItem value={123} /> // ❌ Compile error!`}
            </pre>
            <p className="text-gray-400 text-sm">
              TypeScript catches the error at compile time with a clear message:
              <code className="block mt-2 text-red-400">
                Type 'number' is not assignable to type '"draft" | "published" | "archived"'
              </code>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
