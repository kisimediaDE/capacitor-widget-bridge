import { Capacitor } from '@capacitor/core';
import { WidgetBridgePlugin } from 'capacitor-widget-bridge';

const group = 'group.de.kisimedia.WidgetBridgePluginExample';
const key = 'widgetText';
const platform = Capacitor.getPlatform();
const androidWidget = 'com.example.plugin.MyAppWidget';
const widgetKind = platform === 'android' ? androidWidget : 'ExampleWidget';

const controls = document.querySelector('#widgetControls');
const input = document.querySelector('#widgetText');
const status = document.querySelector('#status');

async function loadItem() {
  const { results } = await WidgetBridgePlugin.getItem({ key, group });
  input.value = results ?? '';
  return results == null ? 'No stored value.' : 'Loaded the stored value.';
}

function bindAction(id, action) {
  document.getElementById(id).addEventListener('click', async () => {
    controls.disabled = true;
    try {
      status.textContent = await action();
    } catch (error) {
      status.textContent = error.message;
    } finally {
      controls.disabled = false;
    }
  });
}

async function initialize() {
  if (!Capacitor.isNativePlatform()) {
    status.textContent = 'Run the demo on iOS or Android to use the widget bridge.';
    return;
  }

  if (platform === 'android') {
    try {
      await WidgetBridgePlugin.setRegisteredWidgets({ widgets: [androidWidget] });
    } catch (error) {
      status.textContent = error.message;
      return;
    }
  }

  bindAction('save', async () => {
    const { results } = await WidgetBridgePlugin.setItem({ key, group, value: input.value });
    if (!results) return 'Could not save the value. Check the App Group configuration.';
    await WidgetBridgePlugin.reloadAllTimelines();
    return 'Saved the value and requested a widget refresh.';
  });

  bindAction('load', loadItem);

  bindAction('remove', async () => {
    const { results } = await WidgetBridgePlugin.removeItem({ key, group });
    if (!results) return 'Could not remove the value. Check the App Group configuration.';
    input.value = '';
    await WidgetBridgePlugin.reloadAllTimelines();
    return 'Removed the value and requested a widget refresh.';
  });

  bindAction('reload', async () => {
    await WidgetBridgePlugin.reloadTimelines({ ofKind: widgetKind });
    return 'Requested a refresh for the text widget.';
  });

  if (platform === 'android') {
    document.getElementById('pin').hidden = false;
    bindAction('pin', async () => {
      const { results } = await WidgetBridgePlugin.requestWidget();
      return results ? 'Check your launcher for the pin request.' : 'The launcher declined the pin request.';
    });
  }

  if (platform === 'ios') {
    document.getElementById('configurations').hidden = false;
    bindAction('configurations', async () => {
      const { results } = await WidgetBridgePlugin.getCurrentConfigurations();
      return results.length
        ? results.map(({ kind, family }) => `${kind} (${family})`).join(', ')
        : 'No widgets are configured.';
    });
  }

  try {
    status.textContent = await loadItem();
  } catch (error) {
    status.textContent = error.message;
  } finally {
    controls.disabled = false;
  }
}

void initialize();
