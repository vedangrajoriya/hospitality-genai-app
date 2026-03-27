import requests
import json

api_key = "6829|2MgrxPNeW5Ik7hNoNXMQi8ebMCoonCWdEyxOEN10c0a7cce0"

# List of common unified API base URLs
base_urls = [
    "https://api.deapi.ai/v1",
    "https://api.deapi.io/v1",
    "https://api.deapi.com/v1",
]

for url in base_urls:
    try:
        print(f"Trying {url}/models...")
        response = requests.get(
            f"{url}/models",
            headers={"Authorization": f"Bearer {api_key}"},
            timeout=5
        )
        if response.status_code == 200:
            print("Success!")
            models = response.json().get('data', [])
            print("Found models:")
            for m in models:
                name = m.get('id', '')
                if 'image' in name or 'flux' in name.lower() or 'dall' in name.lower():
                    print("-", name)
            break
        else:
            print("Failed with status:", response.status_code)
            print(response.text)
    except Exception as e:
        print(f"Error: {e}")
