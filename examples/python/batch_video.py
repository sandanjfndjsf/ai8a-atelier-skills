#!/usr/bin/env python3
"""
ai8a / Atelier — Concurrent Multi-Scene AI Video Batch Generator (Python 3, zero external pip deps)

Usage:
  export ATELIER_API_KEY="your_key_from_ai8a_cn"
  python3 batch_video.py --scenes scenes.json --out ./outputs --upscale

Example scenes.json:
[
  {"name": "scene_01", "prompt": "9:16 handheld morning pour-over coffee steam by cafe window, 1x real speed", "duration": 5, "aspect": "9:16"},
  {"name": "scene_02", "prompt": "9:16 sunlit matte skincare glass serum dropper macro, soft daylight, 1x real speed", "duration": 10, "aspect": "9:16"}
]
"""
import argparse
import concurrent.futures
import json
import os
import pathlib
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

BASE_URL = os.environ.get("ATELIER_BASE_URL", "https://ai8a.cn").rstrip("/")
API_KEY = os.environ.get("ATELIER_API_KEY", "").strip()


def api_request(method: str, path: str, payload: dict | None = None) -> dict:
    if not API_KEY:
        raise RuntimeError("Missing ATELIER_API_KEY env var. Mint a key at https://ai8a.cn/")
    headers = {"Authorization": f"Bearer {API_KEY}"}
    data = None
    if payload is not None:
        headers["Content-Type"] = "application/json"
        data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(f"{BASE_URL}{path}", data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="ignore")
        raise RuntimeError(f"HTTP {exc.code} on {method} {path}: {body}") from exc


def poll_task(task_id: str, interval_sec: float = 4.0, timeout_sec: float = 360.0) -> dict:
    deadline = time.monotonic() + timeout_sec
    while time.monotonic() < deadline:
        info = api_request("GET", f"/api/tasks/{urllib.parse.quote(task_id)}")
        if info.get("status") in ("succeeded", "completed", "failed", "canceled"):
            return info
        time.sleep(interval_sec)
    raise TimeoutError(f"Task {task_id} did not finish within {timeout_sec}s")


def download_file(url: str, dest: pathlib.Path, strip_meta: bool = True) -> None:
    target = (
        f"{BASE_URL}/api/media/strip-meta?src={urllib.parse.quote(url, safe='')}"
        if strip_meta
        else url
    )
    req = urllib.request.Request(target, headers={"User-Agent": "ai8a-python-batch/1.0"})
    dest.parent.mkdir(parents=True, exist_ok=True)
    with urllib.request.urlopen(req, timeout=120) as resp, dest.open("wb") as fp:
        while True:
            chunk = resp.read(65536)
            if not chunk:
                break
            fp.write(chunk)


def run_scene(scene: dict, out_dir: pathlib.Path, upscale: bool, strip_meta: bool) -> dict:
    name = scene.get("name") or f"clip_{int(time.time())}"
    payload = {
        "prompt": scene["prompt"],
        "aspect": scene.get("aspect", "9:16"),
        "duration": scene.get("duration", 5),
    }
    if scene.get("referenceImageUrls"):
        payload["referenceImageUrls"] = scene["referenceImageUrls"]
    if scene.get("referenceVideoUrl"):
        payload["referenceVideoUrl"] = scene["referenceVideoUrl"]

    submitted = api_request("POST", "/api/tasks/video", payload)
    task = poll_task(submitted["taskId"])
    if task.get("status") not in ("succeeded", "completed"):
        return {"name": name, "ok": False, "error": task.get("error") or task.get("status")}

    result = task.get("result") or {}
    video_url = result.get("videoUrl") or (result.get("videos") or [None])[0]
    if not video_url:
        return {"name": name, "ok": False, "error": "missing videoUrl in task result"}

    if upscale:
        up_sub = api_request("POST", "/api/tasks/video-upscale", {"videoUrl": video_url})
        up_task = poll_task(up_sub["taskId"])
        if up_task.get("status") in ("succeeded", "completed"):
            up_res = up_task.get("result") or {}
            video_url = up_res.get("videoUrl") or up_res.get("upscaledUrl") or video_url

    out_file = out_dir / f"{name}.mp4"
    download_file(video_url, out_file, strip_meta=strip_meta)
    return {"name": name, "ok": True, "url": video_url, "saved": str(out_file)}


def main() -> int:
    parser = argparse.ArgumentParser(description="Batch parallel AI video generator via ai8a.cn API")
    parser.add_argument("--scenes", required=True, help="Path to JSON file containing scene list")
    parser.add_argument("--out", default="./outputs", help="Output directory for MP4 clips")
    parser.add_argument("--workers", type=int, default=4, help="Max concurrent jobs (default: 4)")
    parser.add_argument("--upscale", action="store_true", help="Run 2K super-resolution upscale (¥0.15/clip)")
    parser.add_argument("--no-strip-meta", action="store_true", help="Skip metadata cleanup download")
    args = parser.parse_args()

    scenes = json.loads(pathlib.Path(args.scenes).read_text(encoding="utf-8"))
    out_dir = pathlib.Path(args.out)

    results = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, min(args.workers, 12))) as pool:
        futs = [
            pool.submit(run_scene, s, out_dir, args.upscale, not args.no_strip_meta)
            for s in scenes
        ]
        for fut in concurrent.futures.as_completed(futs):
            res = fut.result()
            results.append(res)
            print(json.dumps(res, ensure_ascii=False), flush=True)

    failed = [r for r in results if not r.get("ok")]
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
