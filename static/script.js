const imageInput = document.getElementById("imageInput");
const chooseButton = document.getElementById("chooseButton");
const dropZone = document.getElementById("dropZone");
const previewWrap = document.getElementById("previewWrap");
const imagePreview = document.getElementById("imagePreview");
const removeButton = document.getElementById("removeButton");
const generateButton = document.getElementById("generateButton");
const loading = document.getElementById("loading");
const result = document.getElementById("result");
const caption = document.getElementById("caption");
const copyButton = document.getElementById("copyButton");
const errorBox = document.getElementById("errorBox");

let selectedFile = null;

chooseButton.addEventListener("click", () => imageInput.click());

imageInput.addEventListener("change", () => {
    if (imageInput.files.length) {
        selectFile(imageInput.files[0]);
    }
});

["dragenter", "dragover"].forEach(eventName => {
    dropZone.addEventListener(eventName, event => {
        event.preventDefault();
        dropZone.classList.add("dragover");
    });
});

["dragleave", "drop"].forEach(eventName => {
    dropZone.addEventListener(eventName, event => {
        event.preventDefault();
        dropZone.classList.remove("dragover");
    });
});

dropZone.addEventListener("drop", event => {
    const file = event.dataTransfer.files[0];
    if (file) selectFile(file);
});

function selectFile(file) {
    if (!file.type.startsWith("image/")) {
        showError("Please select a valid image file.");
        return;
    }

    selectedFile = file;

    const reader = new FileReader();

    reader.onload = event => {
        imagePreview.src = event.target.result;
        dropZone.classList.add("hidden");
        previewWrap.classList.remove("hidden");
        generateButton.disabled = false;
        result.classList.add("hidden");
        hideError();
    };

    reader.readAsDataURL(file);
}

removeButton.addEventListener("click", () => {
    selectedFile = null;
    imageInput.value = "";
    imagePreview.src = "";
    previewWrap.classList.add("hidden");
    dropZone.classList.remove("hidden");
    generateButton.disabled = true;
    result.classList.add("hidden");
    hideError();
});

generateButton.addEventListener("click", async () => {
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("image", selectedFile);

    generateButton.disabled = true;
    loading.classList.remove("hidden");
    loading.style.display = "flex";
    result.classList.add("hidden");
    hideError();

    try {
        const response = await fetch("/generate-caption", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok || data.error) {
            throw new Error(data.error || "Caption generation failed.");
        }

        caption.textContent = data.caption;
        result.classList.remove("hidden");
    } catch (error) {
        showError(error.message);
    } finally {
        generateButton.disabled = false;
        loading.classList.add("hidden");
        loading.style.display = "";
    }
});

copyButton.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(caption.textContent);
        copyButton.textContent = "Copied!";
        setTimeout(() => copyButton.textContent = "Copy", 1200);
    } catch {
        showError("Could not copy the caption.");
    }
});

function showError(message) {
    errorBox.textContent = message;
    errorBox.classList.remove("hidden");
}

function hideError() {
    errorBox.classList.add("hidden");
    errorBox.textContent = "";
}
