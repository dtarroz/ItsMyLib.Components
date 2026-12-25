import type { Preview } from "@storybook/web-components";
import { withActions } from 'storybook/actions/decorator';
// @ts-expect-error CSS side-effect imports are handled by Storybook's bundler.
import '../src/stories/styles/preview.css';

const preview: Preview = { 
  tags: ['autodocs'],
  decorators: [withActions],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      autodocs: true,
    },
    backgrounds: {
      options:{

        dark: { name: 'Dark', value: '#161616' },
        light: { name: 'Light', value: '#fff' },
      }
    }
  },
  initialGlobals: {
    backgrounds: { value: 'dark' },
  },
};

export default preview;
