import requests
import json

api_key = "6829|2MgrxPNeW5Ik7hNoNXMQi8ebMCoonCWdEyxOEN10c0a7cce0"
headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}

# Test common balance endpoints
endpoints = [
    "https://api.deapi.ai/api/v1/client/balance",
    "https://api.deapi.ai/api/v1/client/user",
    "https://api.deapi.ai/api/v1/user/balance",
    "https://api.deapi.ai/api/v1/balance"
]

for url in endpoints:
    res = requests.get(url, headers=headers)
    if res.status_code == 200:
        print(f"Success to {url}:")
        print(json.dumps(res.json(), indent=2))
        break
