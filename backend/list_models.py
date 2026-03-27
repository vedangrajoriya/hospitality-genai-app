from google import genai
client = genai.Client(api_key="AIzaSyCNRaB9M_pmfHi-0pJReHv9Urw-Q37-1u4")
print("All Models:")
for m in client.models.list():
    print(m.name)
