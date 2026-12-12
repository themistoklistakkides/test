#!/usr/bin/env python3
"""DLS ArcGIS service discovery (metadata only).

Run this ONLY from the IP address DLS has authorised. It lists every folder,
service, layer and table the server lets you see, and flags layers whose field
names suggest valuation data. It reads metadata only: it never queries features.

Usage:
    python3 scripts/dls_discover.py > dls_services.json
    python3 scripts/dls_discover.py --summary

Standard library only. Requests are spaced by --delay seconds (default 1.0).
"""
import argparse
import json
import re
import sys
import time
import urllib.error
import urllib.request

BASE = "https://eservices.dls.moi.gov.cy/arcgis/rest/services"
ATTRIBUTION = ("Source: Department of Lands and Surveys, Republic of Cyprus. "
               "Licensed under CC BY 4.0.")
VALUE_HINT = re.compile(
    r"(valu|val_|gv|ektim|εκτιμ|price|amount|land_?v|prop_?v|year|201[38]|202[16])",
    re.IGNORECASE,
)


def get_json(url, delay):
    time.sleep(delay)
    sep = "&" if "?" in url else "?"
    req = urllib.request.Request(url + sep + "f=json",
                                 headers={"User-Agent": "cpi-dls-discovery/0.1"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.loads(r.read().decode("utf-8")), None
    except urllib.error.HTTPError as e:
        return None, f"HTTP {e.code}"
    except Exception as e:  # network/JSON errors are reported, not fatal
        return None, type(e).__name__


def discover(delay):
    out = {"base": BASE, "attribution": ATTRIBUTION, "folders": {}, "errors": {}}
    root, err = get_json(BASE, delay)
    if err:
        out["errors"][BASE] = err
        return out
    folders = [""] + root.get("folders", [])
    for folder in folders:
        furl = f"{BASE}/{folder}" if folder else BASE
        fdata, err = get_json(furl, delay) if folder else (root, None)
        if err:
            out["errors"][furl] = err
            continue
        services = []
        for svc in fdata.get("services", []):
            surl = f"{BASE}/{svc['name']}/{svc['type']}"
            sdata, err = get_json(surl, delay)
            if err:
                out["errors"][surl] = err
                continue
            entry = {"name": svc["name"], "type": svc["type"], "url": surl,
                     "capabilities": sdata.get("capabilities"),
                     "maxRecordCount": sdata.get("maxRecordCount"), "layers": []}
            for lyr in sdata.get("layers", []) + sdata.get("tables", []):
                ldata, err = get_json(f"{surl}/{lyr['id']}", delay)
                if err:
                    entry["layers"].append({"id": lyr["id"], "name": lyr.get("name"), "error": err})
                    continue
                fields = [f["name"] for f in ldata.get("fields") or []]
                entry["layers"].append({
                    "id": lyr["id"], "name": ldata.get("name"), "type": ldata.get("type"),
                    "geometryType": ldata.get("geometryType"), "fields": fields,
                    "valuation_candidate_fields": [f for f in fields if VALUE_HINT.search(f)],
                    "relationships": ldata.get("relationships", []),
                })
            services.append(entry)
        out["folders"][folder or "(root)"] = services
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--delay", type=float, default=1.0)
    ap.add_argument("--summary", action="store_true")
    a = ap.parse_args()
    res = discover(a.delay)
    if not a.summary:
        json.dump(res, sys.stdout, ensure_ascii=False, indent=2)
        return
    for folder, services in res["folders"].items():
        for s in services:
            print(f"{s['url']}  [{s['capabilities']}]")
            for l in s["layers"]:
                flag = "  <-- possible valuation" if l.get("valuation_candidate_fields") else ""
                print(f"   {l['id']:>3} {l.get('name')}{flag}")
                if flag:
                    print(f"       fields: {l['valuation_candidate_fields']}")
    for url, err in res["errors"].items():
        print(f"ERROR {err}: {url}")
    print("\n" + ATTRIBUTION)


if __name__ == "__main__":
    main()
