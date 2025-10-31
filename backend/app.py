from flask import Flask, request, jsonify
from flask_cors import CORS
import os, requests, json
from dotenv import load_dotenv

load_dotenv()
app = Flask(__name__)
CORS(app)

OPENAI_KEY = os.getenv("OPENAI_API_KEY")
HELIUS_API_KEY = os.getenv("HELIUS_API_KEY")

if OPENAI_KEY:
    import openai
    openai.api_key = OPENAI_KEY

def mock_roast(wallet, tokens, total_value):
    title = "Trench General"
    quote = f"Wallet {wallet} holds {len(tokens)} dead tokens worth ${total_value:.8f}. Your bags aged worse than milk. 💀 #makeitallback #revengeFI"
    return {"title": title, "quote": quote, "hashtags": ["#makeitallback", "#revengeFI"]}

@app.route("/scan-wallet", methods=["POST"])
def scan_wallet():
    data = request.get_json() or {}
    wallet = data.get("walletAddress")
    if not wallet:
        return jsonify({"error": "walletAddress is required"}), 400

    if not HELIUS_API_KEY:
        return jsonify({"error": "Helius API key is not configured"}), 500

    try:
        url = f"https://api.helius.xyz/v0/addresses/{wallet}/balances?api-key={HELIUS_API_KEY}"
        r = requests.get(url, timeout=15)
        r.raise_for_status()
        data = r.json()
        
        tokens = []
        for token in data.get("tokens", []):
            if token.get("tokenInfo", {}).get('price_info', {}).get('total_price') < 1:
                tokens.append({
                    "symbol": token.get("tokenInfo", {}).get("symbol"),
                    "mint": token.get("mint"),
                    "value": token.get("tokenInfo", {}).get('price_info', {}).get('total_price'),
                    "status": "dust"
                })
        
        total_value = sum(t["value"] for t in tokens)
        return jsonify({"wallet": wallet, "tokens": tokens, "totalValue": total_value})

    except requests.exceptions.RequestException as e:
        return jsonify({"error": str(e)}), 500
    except Exception as e:
        return jsonify({"error": "An unexpected error occurred"}), 500

@app.route("/leaderboard", methods=["GET"])
def leaderboard():
    # Mock data for now
    leaderboard_data = [
        {"rank": 1, "wallet": "0xabc...123", "title": "Trench General", "metrics": "120 dead tokens"},
        {"rank": 2, "wallet": "0xdef...456", "title": "Exit Liquidity Lord", "metrics": "98 dead tokens"},
        {"rank": 3, "wallet": "0xghi...789", "title": "Cope Master", "metrics": "75 dead tokens"},
    ]
    return jsonify(leaderboard_data)

@app.route("/generate-flex", methods=["POST"])
def generate_flex():
    data = request.get_json() or {}
    wallet = data.get("walletAddress", "MOCK")
    tokens = data.get("tokens", [])
    total_value = data.get("totalValue", 0.0)
    if not OPENAI_KEY:
        return jsonify({"ok": True, "result": mock_roast(wallet, tokens, total_value)})

    try:
        system_prompt = ("You are revengeFI — sarcastic, funny, and brutally honest about bad trades. "
                         "Always return JSON: {'title': '...', 'quote': '...', 'hashtags': ['#..']}.")
        user_prompt = f"Wallet {wallet} tokens: {[t.get('symbol') for t in tokens]}. Total: ${total_value:.8f}. Roast them short and memeable."
        response = openai.ChatCompletion.create(
            model="gpt-4o-mini",
            messages=[{"role":"system","content":system_prompt},{"role":"user","content":user_prompt}],
            max_tokens=150,
            temperature=0.9
        )
        text = response.choices[0].message.content.strip()
        try:
            parsed = json.loads(text)
            return jsonify({"ok": True, "result": parsed})
        except Exception:
            return jsonify({"ok": True, "result": {"title":"Trench General","quote":text}})
    except Exception as e:
        return jsonify({"ok":False,"error":str(e),"result":mock_roast(wallet,tokens,total_value)}), 500

if __name__ == "__main__":
    app.run(port=5000, debug=True)
