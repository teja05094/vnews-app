import * as Notifications from "expo-notifications";

export async function registerForPush() {
  const { status } =
    await Notifications.requestPermissionsAsync();

  if (status !== "granted") return;

  return await Notifications.getExpoPushTokenAsync();
}
