import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

def generate_text_groq(prompt: str) -> str:
    """
    Generate a highly descriptive concept using Groq's Llama 3.3 model.
    """
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        return f"Mock Description for: {prompt}\n\nThe resort features transparent glass dome suites embedded within golden desert dunes. Each suite offers panoramic views of the horizon while AI-powered concierge robots assist guests with personalized services... (Please set GROQ_API_KEY in .env)"
    
    try:
        from groq import Groq
        client = Groq(api_key=api_key)
        
        system_instruction = "You are an expert architectural and hospitality designer. Create a rich, vivid, and detailed narrative description of a hospitality concept based on the user's prompt. Make it sound like a premium brochure."
        
        response = client.chat.completions.create(
            messages=[
                {"role": "system", "content": system_instruction},
                {"role": "user", "content": prompt}
            ],
            model="llama-3.3-70b-versatile",
            temperature=0.7,
        )
        return response.choices[0].message.content
    except Exception as e:
        return f"Error generating description: {str(e)}"

def generate_image_concept(prompt: str) -> str:
    """
    Generate an image concept using deAPI's Flux1schnell model.
    Handles the asynchronous polling mechanism of the API.
    """
    api_key = os.getenv("DEAPI_API_KEY")
    if not api_key:
        print("Warning: DEAPI_API_KEY not found in .env, using fallback.")
        return get_fallback_image(prompt)
        
    try:
        import requests
        import time
        
        headers = {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "Accept": "application/json"
        }
        
        # 1. Start Image Generation Job
        payload = {
            "prompt": f"Luxurious, vivid architectural photography, premium and modern hospitality concept: {prompt}",
            "model": "Flux1schnell",
            "seed": 4242,
            "width": 1024,
            "height": 576,
            "steps": 4
        }
        
        res = requests.post("https://api.deapi.ai/api/v1/client/txt2img", headers=headers, json=payload, timeout=15)
        res.raise_for_status()
        
        req_id = res.json().get('data', {}).get('request_id')
        if not req_id:
            print("Warning: No request_id returned from deAPI.")
            return get_fallback_image(prompt)
            
        # 2. Poll for Status
        poll_url = f"https://api.deapi.ai/api/v1/client/request-status/{req_id}"
        max_attempts = 15
        for attempt in range(max_attempts):
            time.sleep(2) # Wait 2 seconds between polls
            status_res = requests.get(poll_url, headers=headers, timeout=10)
            status_res.raise_for_status()
            
            data = status_res.json().get('data', {})
            status = data.get('status')
            
            if status in ['done', 'completed']:
                result_url = data.get('result_url')
                if result_url:
                    return result_url
                break
            elif status in ['error', 'failed']:
                print(f"deAPI generation failed: {data}")
                break
                
        # If we exit the loop without returning, it timed out or failed
        print("Warning: deAPI polling timed out or failed.")
        return get_fallback_image(prompt)
            
    except Exception as e:
        print(f"deAPI Network/Code Error: {e}")
        return get_fallback_image(prompt)

def get_fallback_image(prompt: str) -> str:
    """Returns a beautiful architectural placeholder image from Unsplash."""
    import random
    keywords = "architecture,luxury,resort,design"
    if "space" in prompt.lower() or "futuristic" in prompt.lower():
         keywords = "futuristic,architecture,neon"
    elif "nature" in prompt.lower() or "eco" in prompt.lower():
         keywords = "eco,resort,nature,architecture"
    
    random_seed = random.randint(1, 1000)
    return f"https://source.unsplash.com/1024x576/?{keywords}&sig={random_seed}"
