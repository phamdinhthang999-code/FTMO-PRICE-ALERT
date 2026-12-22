const APP_URL = "https://phamdinhthang999-code.github.io/FTMO-PRICE-ALERT/";

self.addEventListener("push", event => {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = {
      title: "FTMO PRICE ALERT",
      body: event.data ? event.data.text() : "Bạn có cảnh báo giá mới."
    };
  }

  const title = data.title || "FTMO PRICE ALERT";

  const options = {
    body: data.body || data.message || "Có cảnh báo giá mới.",
    tag: data.tag || "ftmo-price-alert",
    data: {
      url: data.url || APP_URL
    },
    requireInteraction: true
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();

  const targetUrl = event.notification.data?.url || APP_URL;

  event.waitUntil(
    clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(windowClients => {
      for (const client of windowClients) {
        if (client.url.startsWith(APP_URL) && "focus" in client) {
          return client.focus();
        }
      }

      return clients.openWindow(targetUrl);
    })
  );
});
