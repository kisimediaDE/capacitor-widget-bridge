export interface WidgetBridgePlugin {
  /**
   * Reads the stored string for the specified key. If the key is missing, iOS returns
   * `results: null` and Android omits `results`.
   *
   * - iOS: Uses UserDefaults with app group support.
   * - Android: Uses SharedPreferences with private app storage.
   *
   * @param {UserDefaultsOptions} options
   * @since 7.0.0
   * @returns {Promise<DataResults<any>>} Promise resolving to the stored value.
   */
  getItem(options: UserDefaultsOptions): Promise<DataResults<any>>;

  /**
   * Sets the value to the user’s defaults/shared preferences associated with the specified key.
   *
   * - iOS: Uses UserDefaults with app group support.
   * - Android: Uses SharedPreferences with private app storage.
   *
   * @param {UserDefaultsOptions} options
   * @since 7.0.0
   * @returns {Promise<DataResults<boolean>>} Promise indicating success or failure.
   */
  setItem(options: UserDefaultsOptions): Promise<DataResults<boolean>>;

  /**
   * Removes the value from the user’s defaults/shared preferences associated with the specified key.
   *
   * - iOS: Uses UserDefaults.
   * - Android: Uses SharedPreferences.
   *
   * @param {UserDefaultsOptions} options
   * @since 7.0.0
   * @returns {Promise<DataResults<boolean>>} Promise indicating success or failure.
   */
  removeItem(options: UserDefaultsOptions): Promise<DataResults<boolean>>;

  /**
   * Requests a refresh for all configured widgets in the app. The OS schedules the update.
   *
   * - iOS: Triggers WidgetCenter reload.
   * - Android: Triggers AppWidgetManager update using registered widget class names.
   *
   * @since 7.0.0
   * @returns {Promise<DataResults<boolean>>} Promise indicating success or no-op.
   */
  reloadAllTimelines(): Promise<DataResults<boolean>>;

  /**
   * Reloads timelines for all widgets of a specified kind.
   *
   * - iOS: Triggers reload of specific widget kind.
   * - Android: Takes the fully qualified class name of the widget provider.
   *
   * @param {TimelinesOptions} options
   * @since 7.0.0
   * @returns {Promise<DataResults<boolean>>} Promise indicating success or no-op.
   */
  reloadTimelines(options: TimelinesOptions): Promise<DataResults<boolean>>;

  /**
   * Registers widget provider class names for dynamic timeline updates on Android.
   *
   * - Android: Used by `reloadAllTimelines` and `requestWidget`.
   *
   * @param {RegisteredWidgetsOptions} options
   * @since 7.0.0
   * @returns {Promise<DataResults<boolean>>} Promise indicating success.
   */
  setRegisteredWidgets(options: RegisteredWidgetsOptions): Promise<DataResults<boolean>>;

  /**
   * Retrieves current widget configurations.
   *
   * - iOS: Returns active widget info via WidgetCenter.
   * - Android: Returns `"not supported"`.
   *
   * @since 7.0.0
   * @returns {Promise<DataResults<any>>} Promise resolving to configuration data.
   */
  getCurrentConfigurations(): Promise<DataResults<any>>;

  /**
   * Requests the user to pin the widget to their home screen.
   *
   * On supported Android launchers, prompts the user to add the first registered widget.
   *
   * @since 8.1.0
   * @returns {Promise<DataResults<boolean>>} Whether the launcher accepted the request for confirmation.
   */
  requestWidget(): Promise<DataResults<boolean>>;
}

export interface UserDefaultsOptions {
  /**
   * The key whose value to retrieve from storage.
   *
   * @since 7.0.0
   */
  key: string;

  /**
   * iOS App Group identifier or Android SharedPreferences file name.
   *
   * @since 7.0.0
   */
  group: string;

  /**
   * The string to store. Required by `setItem`.
   *
   * @since 7.0.0
   */
  value?: string;
}

export interface TimelinesOptions {
  /**
   * The WidgetKit kind on iOS, or the widget provider's fully qualified class name on Android.
   *
   * @since 7.0.0
   */
  ofKind: string;
}

export interface RegisteredWidgetsOptions {
  /**
   * Fully qualified class names of widgets to register for updates.
   *
   * @since 7.0.0
   */
  widgets: string[];
}

export interface DataResults<T> {
  /**
   * Holds response results from native code
   *
   * @since 7.0.0
   */
  results: T;
}
