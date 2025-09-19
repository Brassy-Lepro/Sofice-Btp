from flask import Flask, jsonify, render_template, send_from_directory
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
IMG_DIR = os.path.join(app.static_folder, os.environ.get('FOLDER_IMAGE', 'images'),'images')
print(IMG_DIR)
# Route pour servir les images
@app.route('/images/<path:filename>')
def serve_image(filename):
    return send_from_directory(IMG_DIR, filename)

# API pour récupérer les images par catégorie
@app.route('/api/images/<category>', methods=['GET'])
def get_images(category):
    chemin = os.path.join(IMG_DIR, category)
    if not os.path.exists(chemin) or not os.path.isdir(chemin):
        return jsonify({'error': 'Directory not found!'}), 404
    try:
        images = [f'/images/{category}/{img}' for img in os.listdir(chemin) 
                 if img.lower().endswith(('.jpg', '.jpeg', '.png', '.webp'))]
        return jsonify(images), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Route pour la page d'accueil
@app.route('/')
def index():
    return render_template('index.html')

if __name__ == '__main__':
    app.run(debug=True,host='0.0.0.0')
