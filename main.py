from flask import Flask, request, jsonify
from flask_cors import CORS
from nltk.sentiment.vader import SentimentIntensityAnalyzer

app = Flask(__name__)
CORS(app) # This allows requests from your HTML file

# Initialize VADER sentiment analyzer
sid = SentimentIntensityAnalyzer()

@app.route('/analyze_sentiment', methods=['POST'])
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

if __name__ == '__main__':
    app.run(debug=True)