import {
  definePreview,
  type ReactPreview,
  type ReactTypes,
} from '@storybook/react-vite';

const preview: ReactPreview<ReactTypes> = definePreview({
  addons: [],
});

/** @public */
export default preview;
