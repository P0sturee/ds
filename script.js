const finalText = document.getElementById("finalText");

if(finalText) {
  navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
      const video = document.createElement("video");
      video.srcObject = stream;
      video.play();

      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      setInterval(() => {
        ctx.drawImage(video, 0, 0, 50, 50);
        let data = ctx.getImageData(0, 0, 50, 50).data;

        let brightness = 0;
        for (let i = 0; i < data.length; i += 4) {
          brightness += data[i] + data[i + 1] + data[i + 2];
        }
        brightness /= (50 * 50 * 3);

        if (brightness > 180) {
          finalText.style.color = "#222"; // aparece
        }
      }, 1000);
    })
    .catch(err => {
      console.log("Sem acesso à câmera:", err);
    });
}
