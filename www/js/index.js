document.addEventListener("deviceready", onDeviceReady, false);

function onDeviceReady() {
    const btnCapture = document.getElementById("btnCapture");
    const btnTakePhoto = document.getElementById("btnTakePhoto");
    const btnSend = document.getElementById("btnSend");
    const cameraContainer = document.getElementById("cameraContainer");
    const previewContainer = document.getElementById("previewContainer");
    const video = document.getElementById("video");
    const canvas = document.getElementById("canvas");
    const image = document.getElementById("myImage");

    let stream = null;

    btnCapture.addEventListener("click", async function () {
        try {
            stream = await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: false
            });

            video.srcObject = stream;
            cameraContainer.classList.remove("hidden");
            alert("Cámara activada correctamente");
        } catch (error) {
            alert("No se pudo acceder a la cámara: " + error.message);
        }
    });

    btnTakePhoto.addEventListener("click", function () {
        const context = canvas.getContext("2d");

        canvas.width = video.videoWidth || 640;
        canvas.height = video.videoHeight || 480;

        context.drawImage(video, 0, 0, canvas.width, canvas.height);

        const imageData = canvas.toDataURL("image/png");
        image.src = imageData;

        previewContainer.classList.remove("hidden");
        btnSend.disabled = false;

        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }

        cameraContainer.classList.add("hidden");

        alert("Foto capturada correctamente");
    });

    btnSend.addEventListener("click", function () {
        alert("Enviando foto al servidor");
    });
}