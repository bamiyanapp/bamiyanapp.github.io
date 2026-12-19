const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "app.js"), "utf8");

function loadGetPosition(navigator) {
  const alerts = [];
  const context = vm.createContext({
    navigator,
    alert: (message) => alerts.push(message),
  });
  vm.runInContext(source, context);
  return { getPosition: context.getPosition, alerts };
}

test("取得成功時は緯度と経度を表示する", () => {
  const { getPosition, alerts } = loadGetPosition({
    geolocation: {
      getCurrentPosition: (onSuccess) =>
        onSuccess({ coords: { latitude: 35.681, longitude: 139.767 } }),
    },
  });
  getPosition();
  assert.deepEqual(alerts, ["緯度：35.681、経度：139.767"]);
});

test("取得失敗時は理由を表示する", () => {
  const { getPosition, alerts } = loadGetPosition({
    geolocation: {
      getCurrentPosition: (_onSuccess, onError) =>
        onError({ message: "User denied Geolocation" }),
    },
  });
  getPosition();
  assert.deepEqual(alerts, [
    "位置情報を取得できませんでした（User denied Geolocation）",
  ]);
});

test("位置情報に未対応のブラウザではその旨を表示する", () => {
  const { getPosition, alerts } = loadGetPosition({});
  getPosition();
  assert.deepEqual(alerts, ["このブラウザは位置情報取得に対応していません"]);
});
