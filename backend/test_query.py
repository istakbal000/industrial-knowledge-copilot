import requests
import json

def test_query():
    print("Testing the /query endpoint...")
    
    question = "Has Pump-204 had any safety issues, and is current maintenance compliant with OISD standards?"
    
    print(f"Question: {question}\n")
    
    payload = {
        "question": question,
        "top_k": 5
    }
    
    response = requests.post("http://localhost:8080/query/", json=payload)
    
    if response.status_code == 200:
        data = response.json()
        print("--- Answer ---")
        print(data.get("answer"))
        print("\n--- Sources Used ---")
        for i, source in enumerate(data.get("sources", [])):
            filename = source.get("source_filename", "Unknown")
            print(f"[{i+1}] {filename}")
    else:
        print(f"Failed with status code {response.status_code}")
        print(response.text)

if __name__ == "__main__":
    test_query()
