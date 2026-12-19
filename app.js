function getPosition() {
  if (!navigator.geolocation) {
    alert("このブラウザは位置情報取得に対応していません");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    function (position) {
      alert(
        "緯度：" +
          position.coords.latitude +
          "、経度：" +
          position.coords.longitude,
      );
    },
    function (error) {
      alert("位置情報を取得できませんでした（" + error.message + "）");
    },
  );
}
