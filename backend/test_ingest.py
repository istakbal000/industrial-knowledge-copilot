import os
import requests
import time

def test_ingestion():
    docs_dir = os.path.join(os.path.dirname(__file__), "sample_docs")
    files_to_test = [
        "maintenance_log.xlsx",
        "sop.pdf",
        "inspection_report.pdf",
        "incident_report.pdf"
    ]
    
    # Wait for the server to be ready
    print("Waiting for server to start...")
    for _ in range(30):
        try:
            res = requests.get("http://localhost:8080/")
            if res.status_code == 200:
                print("Server is up!")
                break
        except requests.exceptions.ConnectionError:
            time.sleep(1)
    else:
        print("Server did not start in time. Exiting test.")
        return

    for filename in files_to_test:
        filepath = os.path.join(docs_dir, filename)
        if not os.path.exists(filepath):
            print(f"File not found: {filepath}")
            continue

        print(f"\n--- Testing ingestion for {filename} ---")
        with open(filepath, "rb") as f:
            response = requests.post("http://localhost:8080/ingest/", files={"file": (filename, f)})
            
        if response.status_code == 200:
            data = response.json()
            print(f"Success! Chunks processed: {data.get('chunks_processed', 0)}")
            print("Extracted Entities:")
            entities = data.get('entities', {})
            for k, v in entities.items():
                print(f"  {k}: {v}")
        else:
            print(f"Failed with status code {response.status_code}")
            print(response.text)

if __name__ == "__main__":
    test_ingestion()

