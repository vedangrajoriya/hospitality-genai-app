import requests

api_key = "6829|2MgrxPNeW5Ik7hNoNXMQi8ebMCoonCWdEyxOEN10c0a7cce0"
host = "https://api.deapi.ai"

paths_to_probe = [
    "/v1/models",
    "/api/v1/models",
    "/v1/images/generations",
    "/api/v1/images/generations",
    "/v1/images/generate",
    "/api/images/generate",
    "/api/generate",
    "/generate",
    "/api/flux",
    "/v1/flux"
]

headers = {
    "Authorization": f"Bearer {api_key}",
    "User-Agent": "Mozilla/5.0",
    "Content-Type": "application/json"
}
payload = {
    "prompt": "test",
    "model": "flux"
}

print("Probing endpoints...")
for path in paths_to_probe:
    url = f"{host}{path}"
    try:
        # We use POST since generation is usually POST
        res = requests.post(url, headers=headers, json=payload, timeout=5)
        print(f"{path}: {res.status_code}")
        if res.status_code not in [404, 1010]:
            print("Response:", res.text[:200])
    except Exception as e:
        print(f"{path}: Error {e}")
