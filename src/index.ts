import { registerPlugin } from '@capacitor/core';

import type { WidgetBridgePlugin } from './definitions.js';

const WidgetBridgePlugin = registerPlugin<WidgetBridgePlugin>('WidgetBridgePlugin');
export type * from './definitions.js';
export { WidgetBridgePlugin };
