from flask import Flask, request, jsonify, send_from_directory, send_file
from flask_cors import CORS
from nltk.sentiment.vader import SentimentIntensityAnalyzer
import nltk
import os

app = Flask(__name__, static_folder='dist', static_url_path='')
CORS(app)

# Download VADER lexicon on startup (needed for production)
try:
    nltk.data.find('vader_lexicon')
except LookupError:
    nltk.download('vader_lexicon')

# Initialize VADER sentiment analyzer
sid = SentimentIntensityAnalyzer()

@app.route('/api/analyze_sentiment', methods=['POST'])
def analyze_sentiment():
    """
    Analyzes the sentiment of a given text and returns the scores.
    """
    data = request.get_json()
    text = data.get('text', '')

    if not text:
        return jsonify({"error": "No text provided"}), 400

    sentiment_scores = sid.polarity_scores(text)
    
    # Determine overall sentiment category
    compound_score = sentiment_scores['compound']
    if compound_score >= 0.05:
        sentiment = "positive"
    elif compound_score <= -0.05:
        sentiment = "negative"
    else:
        sentiment = "neutral"

    return jsonify({
        "text": text,
        "sentiment": sentiment,
        "scores": {
            "compound": compound_score,
            "positive": sentiment_scores['pos'],
            "neutral": sentiment_scores['neu'],
            "negative": sentiment_scores['neg']
        }
    })

# Serve React app
@app.route('/')
def serve_react():
    return send_from_directory(app.static_folder, 'index.html')

# Handle React Router (catch-all route)
@app.route('/<path:path>')
def catch_all(path):
    if path.startswith('api/'):
        return jsonify({"error": "API endpoint not found"}), 404
    
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    else:
        return send_from_directory(app.static_folder, 'index.html')

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 10000))
    app.run(host='0.0.0.0', port=port, debug=False)


# from flask import Flask, request, jsonify
# from flask_cors import CORS
# from nltk.sentiment.vader import SentimentIntensityAnalyzer

# app = Flask(__name__)
# CORS(app) # This allows requests from your HTML file

# # Initialize VADER sentiment analyzer
# sid = SentimentIntensityAnalyzer()

# @app.route('/analyze_sentiment', methods=['POST'])
# def analyze_sentiment():
#     """
#     Analyzes the sentiment of a given text and returns the scores.
#     """
#     data = request.get_json()
#     text = data.get('text', '')

#     if not text:
#         return jsonify({"error": "No text provided"}), 400

#     sentiment_scores = sid.polarity_scores(text)
    
#     # Determine overall sentiment category
#     compound_score = sentiment_scores['compound']
#     if compound_score >= 0.05:
#         sentiment = "positive"
#     elif compound_score <= -0.05:
#         sentiment = "negative"
#     else:
#         sentiment = "neutral"

#     return jsonify({
#         "text": text,
#         "sentiment": sentiment,
#         "scores": {
#             "compound": compound_score,
#             "positive": sentiment_scores['pos'],
#             "neutral": sentiment_scores['neu'],
#             "negative": sentiment_scores['neg']
#         }
#     })

# if __name__ == '__main__':
#     app.run(debug=True)