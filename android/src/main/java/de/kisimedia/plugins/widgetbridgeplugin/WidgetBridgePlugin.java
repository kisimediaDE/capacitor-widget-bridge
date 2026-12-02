package de.kisimedia.plugins.widgetbridgeplugin;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.util.Log;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.ArrayList;
import java.util.List;

@CapacitorPlugin(name = "WidgetBridgePlugin")
public class WidgetBridgePlugin extends Plugin {

    private static final String TAG = "WidgetBridgePlugin";
    public static volatile String[] registeredWidgetProviders = new String[] {};

    private SharedPreferences getPrefs(String group) {
        return getContext().getSharedPreferences(group, Context.MODE_PRIVATE);
    }

    @PluginMethod
    public void getItem(PluginCall call) {
        String key = call.getString("key");
        String group = call.getString("group");

        if (key == null || group == null) {
            call.reject("Missing key or group");
            return;
        }

        SharedPreferences prefs = getPrefs(group);
        String value = prefs.getString(key, null);
        call.resolve(new JSObject().put("results", value));
    }

    @PluginMethod
    public void setItem(PluginCall call) {
        String key = call.getString("key");
        String group = call.getString("group");
        String value = call.getString("value");

        if (key == null || group == null || value == null) {
            call.reject("Missing key, group, or value");
            return;
        }

        SharedPreferences.Editor editor = getPrefs(group).edit();
        editor.putString(key, value);
        editor.apply();
        call.resolve(new JSObject().put("results", true));
    }

    @PluginMethod
    public void removeItem(PluginCall call) {
        String key = call.getString("key");
        String group = call.getString("group");

        if (key == null || group == null) {
            call.reject("Missing key or group");
            return;
        }

        SharedPreferences.Editor editor = getPrefs(group).edit();
        editor.remove(key);
        editor.apply();
        call.resolve(new JSObject().put("results", true));
    }

    @PluginMethod
    public void reloadAllTimelines(PluginCall call) {
        for (String className : registeredWidgetProviders) {
            try {
                reloadWidget(className);
            } catch (ClassNotFoundException e) {
                Log.w(TAG, "Widget class not found: " + className, e);
            }
        }

        call.resolve(new JSObject().put("results", true));
    }

    @PluginMethod
    public void reloadTimelines(PluginCall call) {
        String kind = call.getString("ofKind");

        if (kind == null) {
            call.reject("Missing ofKind parameter");
            return;
        }

        try {
            reloadWidget(kind);
            call.resolve(new JSObject().put("results", true));
        } catch (ClassNotFoundException e) {
            call.reject("Widget class not found: " + kind);
        }
    }

    private void reloadWidget(String className) throws ClassNotFoundException {
        Context context = getContext();
        Class<?> widgetClass = Class.forName(className);
        ComponentName component = new ComponentName(context, widgetClass);
        int[] ids = AppWidgetManager.getInstance(context).getAppWidgetIds(component);

        if (ids.length > 0) {
            Intent updateIntent = new Intent(AppWidgetManager.ACTION_APPWIDGET_UPDATE).setComponent(component);
            updateIntent.putExtra(AppWidgetManager.EXTRA_APPWIDGET_IDS, ids);
            context.sendBroadcast(updateIntent);
        }
    }

    @PluginMethod
    public void setRegisteredWidgets(PluginCall call) {
        JSArray widgets = call.getArray("widgets");
        if (widgets == null) {
            call.reject("Missing widgets array");
            return;
        }

        List<String> providerNames = new ArrayList<>();
        for (int i = 0; i < widgets.length(); i++) {
            if (widgets.opt(i) instanceof String providerName) {
                providerNames.add(providerName);
            }
        }

        registeredWidgetProviders = providerNames.toArray(new String[0]);
        call.resolve(new JSObject().put("results", true));
    }

    @PluginMethod
    public void getCurrentConfigurations(PluginCall call) {
        call.resolve(new JSObject().put("results", "not supported"));
    }

    @PluginMethod
    public void requestWidget(PluginCall call) {
        Context context = getContext();

        String[] providers = registeredWidgetProviders;
        if (providers.length == 0) {
            call.reject("No registered widget provider");
            return;
        }

        try {
            Class<?> widgetClass = Class.forName(providers[0]);
            ComponentName myWidgetProvider = new ComponentName(context, widgetClass);

            AppWidgetManager appWidgetManager = AppWidgetManager.getInstance(context);

            if (appWidgetManager.isRequestPinAppWidgetSupported()) {
                Intent pinnedWidgetCallbackIntent = new Intent(context, widgetClass); // Optional callback
                PendingIntent successCallback = PendingIntent.getBroadcast(
                    context,
                    0,
                    pinnedWidgetCallbackIntent,
                    PendingIntent.FLAG_UPDATE_CURRENT |
                        (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S ? PendingIntent.FLAG_MUTABLE : PendingIntent.FLAG_IMMUTABLE)
                );

                boolean requested = appWidgetManager.requestPinAppWidget(myWidgetProvider, null, successCallback);
                call.resolve(new JSObject().put("results", requested));
            } else {
                call.reject("Pinning not supported");
            }
        } catch (ClassNotFoundException e) {
            call.reject("Error: Widget provider class not found: " + e.getMessage());
            e.printStackTrace();
        } catch (IllegalArgumentException e) {
            call.reject("Error: Invalid argument: " + e.getMessage());
            e.printStackTrace();
        } catch (NullPointerException e) {
            call.reject("Error: Null pointer encountered: " + e.getMessage());
            e.printStackTrace();
        } catch (Exception e) {
            call.reject("Unexpected error: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
