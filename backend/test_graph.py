"""
Test script for the /graph endpoint.
Calls the API and saves the Pyvis HTML to a local file for visual inspection.
"""
import requests
import json

BASE_URL = "http://localhost:8080"
EQUIPMENT_ID = "Pump-204"


def test_graph_json():
    """Hit the JSON graph endpoint and print the node/edge summary."""
    print(f"=== Testing GET /graph/{EQUIPMENT_ID} (JSON) ===\n")
    resp = requests.get(f"{BASE_URL}/graph/{EQUIPMENT_ID}")

    if resp.status_code != 200:
        print(f"FAILED — status {resp.status_code}")
        print(resp.text)
        return

    data = resp.json()
    nodes = data.get("nodes", [])
    edges = data.get("edges", [])

    print(f"Nodes ({len(nodes)}):")
    for n in nodes:
        print(f"  [{n.get('type', '?'):12s}] {n.get('label', n.get('id'))}")

    print(f"\nEdges ({len(edges)}):")
    for e in edges:
        print(f"  {e['from']}  --{e.get('label', '?')}-->  {e['to']}")

    if data.get("message"):
        print(f"\nMessage: {data['message']}")


def test_graph_html():
    """Download the Pyvis HTML and save it locally for manual review."""
    print(f"\n=== Testing GET /graph/{EQUIPMENT_ID}/html (Pyvis) ===\n")
    resp = requests.get(f"{BASE_URL}/graph/{EQUIPMENT_ID}/html")

    if resp.status_code != 200:
        print(f"FAILED — status {resp.status_code}")
        print(resp.text[:500])
        return

    out_path = "graph_preview.html"
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(resp.text)
    print(f"Saved interactive graph → {out_path}")
    print(f"Open it in a browser to inspect the visualization.")


if __name__ == "__main__":
    test_graph_json()
    test_graph_html()
