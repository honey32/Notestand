import { VNode, h } from 'maquette';
import { _if } from '#app/utils';
import { toastShown } from '../store';

export function toast(): VNode {
  return h('div.toast_wrapper', {}, [
    h('div.toast', { classes: { hidden: toastShown.value === null } }, [
      toastShown.value || '　',
    ]),
  ]);
}
