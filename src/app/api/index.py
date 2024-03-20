import json
from flask_caching import Cache
from flask import Flask, request, jsonify
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)

# Configure the cache
app.config['CACHE_TYPE'] = 'SimpleCache'  # Consider using 'FileSystemCache' or 'RedisCache' for production
cache = Cache(app)

# Load bank names from JSON file
def load_bank_names():
    with open('data/banks.json', 'r') as file:  # Adjust the file path if necessary
        data = json.load(file)
        bank_names = [bank['name'] for bank in data]
    return bank_names

bank_names = load_bank_names()
tfidf_vectorizer = TfidfVectorizer()
tfidf_matrix = tfidf_vectorizer.fit_transform(bank_names)

@app.route('/recommendations', methods=['POST'])
@cache.memoize(60)  # Cache the result of this view for 60 seconds
def recommendations():
    data = request.get_json()
    target_bank = data.get('bankName')
    if not target_bank:
        return jsonify({'error': 'Bank name is required'}), 400

    # Vectorize the target bank name using the fitted TF-IDF model
    target_vec = tfidf_vectorizer.transform([target_bank])

    # Calculate cosine similarity between the target bank and all other banks
    cos_similarities = cosine_similarity(target_vec, tfidf_matrix)

    # Get the top 10 most similar banks, excluding the target bank itself
    similar_indices = cos_similarities[0].argsort()[:-11:-1]
    recommended_banks = [bank_names[i] for i in similar_indices if bank_names[i] != target_bank][:10]

    return jsonify(recommended_banks)

if __name__ == '__main__':
    app.run(debug=True)
