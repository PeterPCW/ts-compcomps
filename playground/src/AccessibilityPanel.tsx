import { useState } from 'react';
import { createTypedRadioGroup } from '../../src/index';

type Status = 'draft' | 'published' | 'archived';

const StatusRadio = createTypedRadioGroup<Status>();

interface AriaAttribute {
  name: string;
  value: string;
  description: string;
}

interface ComponentAria {
  componentName: string;
  attributes: AriaAttribute[];
}

const COMPONENT_ARIA: ComponentAria[] = [
  {
    componentName: 'RadioGroup',
    attributes: [
      { name: 'role', value: 'radiogroup', description: 'Identifies the group as a radio group' },
      { name: 'aria-checked', value: 'false', description: 'Indicates the current checked state' },
      { name: 'aria-label', value: '"Payment method"', description: 'Provides an accessible label' },
      { name: 'aria-labelledby', value: 'elementId', description: 'Links to a labeling element' },
    ],
  },
  {
    componentName: 'RadioItem',
    attributes: [
      { name: 'role', value: 'radio', description: 'Identifies the element as a radio button' },
      { name: 'aria-checked', value: 'true | false', description: 'Indicates whether this radio is checked' },
      { name: 'tabindex', value: '0 | -1', description: 'Keyboard navigation focus' },
      { name: 'aria-disabled', value: 'true', description: 'Present when the item is disabled' },
    ],
  },
  {
    componentName: 'Tabs',
    attributes: [
      { name: 'role', value: 'tablist', description: 'Identifies the container as a tabs list' },
      { name: 'aria-label', value: '"Navigation"', description: 'Provides an accessible label' },
      { name: 'aria-orientation', value: 'horizontal | vertical', description: 'Indicates tab orientation' },
    ],
  },
  {
    componentName: 'Tab',
    attributes: [
      { name: 'role', value: 'tab', description: 'Identifies the element as a tab' },
      { name: 'aria-selected', value: 'true | false', description: 'Indicates whether this tab is active' },
      { name: 'aria-controls', value: 'panel-id', description: 'Links to the controlled tab panel' },
      { name: 'tabindex', value: '0 | -1', description: 'Focus management' },
    ],
  },
  {
    componentName: 'TabPanel',
    attributes: [
      { name: 'role', value: 'tabpanel', description: 'Identifies the content panel' },
      { name: 'aria-labelledby', value: 'tab-id', description: 'Links to the labeling tab' },
      { name: 'tabindex', value: '0', description: 'Makes panel focusable' },
    ],
  },
  {
    componentName: 'SegmentedControl',
    attributes: [
      { name: 'role', value: 'group', description: 'Identifies as a group of options' },
      { name: 'role', value: 'radio', description: 'Each item has radio role' },
      { name: 'aria-label', value: '"View mode"', description: 'Accessible label for the group' },
    ],
  },
];

export default function AccessibilityPanel() {
  const [selectedComponent, setSelectedComponent] = useState<string>('RadioGroup');

  const component = COMPONENT_ARIA.find((c) => c.componentName === selectedComponent);

  return (
    <div className="space-y-8">
      {/* Component Selector */}
      <section className="bg-gray-800 rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">ARIA Attributes by Component</h2>
        <p className="text-gray-400 mb-6">
          ts-compcomps automatically applies ARIA attributes through Radix UI primitives.
          Select a component to see what attributes are applied:
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {COMPONENT_ARIA.map((c) => (
            <button
              key={c.componentName}
              onClick={() => setSelectedComponent(c.componentName)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedComponent === c.componentName
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {c.componentName}
            </button>
          ))}
        </div>

        {component && (
          <div className="bg-gray-900 rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-800">
                <tr>
                  <th className="text-left px-4 py-3 font-medium">Attribute</th>
                  <th className="text-left px-4 py-3 font-medium">Example Value</th>
                  <th className="text-left px-4 py-3 font-medium">Description</th>
                </tr>
              </thead>
              <tbody>
                {component.attributes.map((attr) => (
                  <tr key={attr.name} className="border-t border-gray-800">
                    <td className="px-4 py-3 font-mono text-blue-400">{attr.name}</td>
                    <td className="px-4 py-3 font-mono text-green-400">{attr.value}</td>
                    <td className="px-4 py-3 text-gray-400">{attr.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Keyboard Navigation */}
      <section className="bg-gray-800 rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Keyboard Navigation</h2>
        <p className="text-gray-400 mb-6">
          All components support full keyboard navigation out of the box:
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-900 rounded-lg p-4">
            <h3 className="font-medium text-blue-400 mb-3">RadioGroup / SegmentedControl</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><kbd className="bg-gray-800 px-2 py-1 rounded text-xs">← →</kbd> or <kbd className="bg-gray-800 px-2 py-1 rounded text-xs">↑ ↓</kbd> Navigate between items</li>
              <li><kbd className="bg-gray-800 px-2 py-1 rounded text-xs">Home</kbd> Jump to first item</li>
              <li><kbd className="bg-gray-800 px-2 py-1 rounded text-xs">End</kbd> Jump to last item</li>
              <li><kbd className="bg-gray-800 px-2 py-1 rounded text-xs">Enter</kbd> or <kbd className="bg-gray-800 px-2 py-1 rounded text-xs">Space</kbd> Select item</li>
            </ul>
          </div>

          <div className="bg-gray-900 rounded-lg p-4">
            <h3 className="font-medium text-blue-400 mb-3">Tabs</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><kbd className="bg-gray-800 px-2 py-1 rounded text-xs">← →</kbd> Navigate between tabs</li>
              <li><kbd className="bg-gray-800 px-2 py-1 rounded text-xs">Home</kbd> Jump to first tab</li>
              <li><kbd className="bg-gray-800 px-2 py-1 rounded text-xs">End</kbd> Jump to last tab</li>
              <li><kbd className="bg-gray-800 px-2 py-1 rounded text-xs">Enter</kbd> or <kbd className="bg-gray-800 px-2 py-1 rounded text-xs">Space</kbd> Activate tab</li>
            </ul>
          </div>

          <div className="bg-gray-900 rounded-lg p-4">
            <h3 className="font-medium text-blue-400 mb-3">Accordion</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><kbd className="bg-gray-800 px-2 py-1 rounded text-xs">Enter</kbd> or <kbd className="bg-gray-800 px-2 py-1 rounded text-xs">Space</kbd> Toggle item</li>
              <li><kbd className="bg-gray-800 px-2 py-1 rounded text-xs">Tab</kbd> Move between accordion items</li>
            </ul>
          </div>

          <div className="bg-gray-900 rounded-lg p-4">
            <h3 className="font-medium text-blue-400 mb-3">Select</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><kbd className="bg-gray-800 px-2 py-1 rounded text-xs">↑ ↓</kbd> Navigate options</li>
              <li><kbd className="bg-gray-800 px-2 py-1 rounded text-xs">Enter</kbd> or <kbd className="bg-gray-800 px-2 py-1 rounded text-xs">Space</kbd> Open / Select</li>
              <li><kbd className="bg-gray-800 px-2 py-1 rounded text-xs">Escape</kbd> Close dropdown</li>
              <li><kbd className="bg-gray-800 px-2 py-1 rounded text-xs">Home</kbd> / <kbd className="bg-gray-800 px-2 py-1 rounded text-xs">End</kbd> Jump to first/last</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Live Demo with ARIA */}
      <section className="bg-gray-800 rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Live Demo with Inspector</h2>
        <p className="text-gray-400 mb-6">
          Here's a live RadioGroup - use your browser's developer tools to inspect the ARIA attributes:
        </p>

        <div className="bg-gray-900 p-6 rounded-lg mb-4">
          <StatusRadio.RadioGroup
            value="draft"
            onValueChange={(v) => console.log(v)}
            aria-label="Document status"
            className="flex flex-col gap-4"
          >
            <StatusRadio.RadioItem value="draft" className="flex items-center gap-3">
              <StatusRadio.RadioIndicator className="w-5 h-5 rounded-full border-2 border-gray-500 flex items-center justify-center" />
              <span>Draft</span>
            </StatusRadio.RadioItem>
            <StatusRadio.RadioItem value="published" className="flex items-center gap-3">
              <StatusRadio.RadioIndicator className="w-5 h-5 rounded-full border-2 border-gray-500 flex items-center justify-center" />
              <span>Published</span>
            </StatusRadio.RadioItem>
            <StatusRadio.RadioItem value="archived" className="flex items-center gap-3">
              <StatusRadio.RadioIndicator className="w-5 h-5 rounded-full border-2 border-gray-500 flex items-center justify-center" />
              <span>Archived</span>
            </StatusRadio.RadioItem>
          </StatusRadio.RadioGroup>
        </div>

        <p className="text-sm text-gray-500">
          Tip: Open Chrome DevTools → Elements panel and look for <code className="bg-gray-800 px-1 rounded">role="radiogroup"</code> and <code className="bg-gray-800 px-1 rounded">role="radio"</code>
        </p>
      </section>
    </div>
  );
}
