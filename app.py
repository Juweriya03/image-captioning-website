from flask import Flask, render_template, request, jsonify
from transformers import BlipProcessor, BlipForConditionalGeneration
from PIL import Image
import os
import uuid

app = Flask(__name__)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

MODEL_NAME = "Salesforce/blip-image-captioning-base"

print("Loading BLIP model...")
processor = BlipProcessor.from_pretrained(MODEL_NAME)
model = BlipForConditionalGeneration.from_pretrained(MODEL_NAME)
print("Model loaded successfully.")


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/generate-caption", methods=["POST"])
def generate_caption():
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded."}), 400

    image_file = request.files["image"]

    if not image_file.filename:
        return jsonify({"error": "Please select an image."}), 400

    try:
        filename = f"{uuid.uuid4().hex}.jpg"
        filepath = os.path.join(app.config["UPLOAD_FOLDER"], filename)
        image_file.save(filepath)

        image = Image.open(filepath).convert("RGB")
        inputs = processor(images=image, return_tensors="pt")

        output = model.generate(
            **inputs,
            max_new_tokens=50,
            num_beams=5
        )

        caption = processor.decode(
            output[0],
            skip_special_tokens=True
        ).strip()

        return jsonify({"caption": caption})

    except Exception as exc:
        return jsonify({"error": f"Caption generation failed: {exc}"}), 500

    finally:
        try:
            if os.path.exists(filepath):
                os.remove(filepath)
        except Exception:
            pass


if __name__ == "__main__":
    app.run(debug=True)
