# Visionary AI — Image Caption Generator

A Flask web application that generates natural-language captions for uploaded images using the pretrained Salesforce BLIP image-captioning model.

## Features

- Image upload
- Drag-and-drop support
- Image preview
- AI caption generation
- Copy caption
- Responsive interface

## Tech Stack

- Python
- Flask
- PyTorch
- Hugging Face Transformers
- BLIP
- Pillow
- HTML
- CSS
- JavaScript

## Setup

1. Create and activate a virtual environment.

Windows:

```bash
python -m venv venv
venv\Scripts\activate
```

2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Start the application:

```bash
python app.py
```

4. Open:

http://127.0.0.1:5000

The first run downloads the pretrained BLIP model from Hugging Face, so it can take longer than later runs.

## Model

Salesforce/blip-image-captioning-base

BLIP is a vision-language model capable of image captioning and other multimodal tasks.
