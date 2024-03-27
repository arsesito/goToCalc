from flask import Flask, request, jsonify
import json
from flask_caching import Cache
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)
# Example configuration for SimpleCache with a specified timeout
app.config['CACHE_TYPE'] = 'SimpleCache'
DAY_IN_SECONDS = 86400  # 1 day
app.config['CACHE_DEFAULT_TIMEOUT'] = DAY_IN_SECONDS

cache = Cache(app)
cache.init_app(app)

def load_bank_names():
    with open('data/banks.json', 'r') as file:
        data = json.load(file)
        return [bank['name'] for bank in data]

bank_names = load_bank_names()
tfidf_vectorizer = TfidfVectorizer()
tfidf_matrix = tfidf_vectorizer.fit_transform(bank_names)

@app.route('/api/recommendations', methods=['GET'])
def recommendations():
    # data = request.get_json()
    target_bank = request.args.get('bankName')
    if not target_bank:
        return jsonify({'error': 'Bank name is required'}), 400

    cache_key = f"recommendations-{target_bank}"
    # Attempt to get a cached response
    cached_response = cache.get(cache_key)

    if cached_response:
        # If a cached response exists, return it, noting that it came from the cache
        cached_response['from_cache'] = True
        return jsonify(cached_response)

    # If not cached, perform the TF-IDF transformation and cosine similarity calculation
    target_vec = tfidf_vectorizer.transform([target_bank])
    cos_similarities = cosine_similarity(target_vec, tfidf_matrix)
    similar_indices = cos_similarities[0].argsort()[:-16:-1]
    recommended_banks = [bank_names[i] for i in similar_indices if bank_names[i] != target_bank][:15]

    response_data = {
        "from_cache": False,
        "banks": recommended_banks,
        "count": len(recommended_banks)
    }

    # Cache this new result before returning it
    cache.set(cache_key, response_data, timeout=app.config['CACHE_DEFAULT_TIMEOUT'])

    return jsonify(response_data)

if __name__ == '__main__':
    app.run(debug=False)