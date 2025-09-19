from flask import Flask, request, jsonify
from flask_cors import CORS
import PyPDF2
import io

# Initialize the Flask application
app = Flask(__name__)
# Enable Cross-Origin Resource Sharing (CORS) to allow your React app to communicate with this server
CORS(app)

@app.route('/upload', methods=['POST'])
def upload_file():
    # Check if a file was sent in the request
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    
    file = request.files['file']

    # Check if the user selected a file
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400

    if file and file.filename.endswith('.pdf'):
        try:
            # Read the file from memory
            pdf_in_memory = io.BytesIO(file.read())
            
            # Process the PDF
            pdfreader = PyPDF2.PdfReader(pdf_in_memory)
            full_text = ""
            for page in pdfreader.pages:
                text = page.extract_text()
                if text:
                    full_text += text + "\n"
            
            # Return the extracted text as a JSON response
            return jsonify({"text": full_text})

        except Exception as e:
            return jsonify({"error": str(e)}), 500

    return jsonify({"error": "Invalid file type, please upload a PDF"}), 400


if __name__ == '__main__':

    app.run(debug=True)
