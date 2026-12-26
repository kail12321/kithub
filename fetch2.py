# -*- coding: utf-8 -*-
"""拉取仓库真实数据并生成 data.js
数据源：
  - ungh.cc      : 星标 / Fork / 英文简介 / 最近提交时间（免鉴权）
  - shields.io   : 主要语言 / 许可证
  - 已有缓存     : 保留 GitHub API 抓到的 topics / homepage
用法: python fetch2.py
"""
import json, os, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from tools_src import CATS, T

UA = {"User-Agent": "kithub-builder/1.0", "Accept": "application/json"}
OLD_CACHE = os.path.join(HERE, "repos_cache.json")
CACHE = os.path.join(HERE, "repos_cache2.json")

LANG_FIX = {
    "go": "Go", "rust": "Rust", "python": "Python", "javascript": "JavaScript",
    "typescript": "TypeScript", "c": "C", "c++": "C++", "c#": "C#", "java": "Java",
    "shell": "Shell", "php": "PHP", "ruby": "Ruby", "swift": "Swift", "kotlin": "Kotlin",
    "dart": "Dart", "vue": "Vue", "html": "HTML", "css": "CSS", "lua": "Lua",
    "vim script": "Vim Script", "markdown": "Markdown", "jupyter notebook": "Jupyter Notebook",
    "batchfile": "Batchfile", "powershell": "PowerShell", "perl": "Perl", "assembly": "Assembly",
    "makefile": "Makefile", "dockerfile": "Dockerfile", "objective-c": "Objective-C",
    "scala": "Scala", "haskell": "Haskell", "elixir": "Elixir", "zig": "Zig", "r": "R",
    "tex": "TeX", "scss": "SCSS", "svelte": "Svelte", "clojure": "Clojure", "nim": "Nim",
}
BAD = {"repo not found", "invalid", "not found", "unknown", "none", "no license", ""}


def get_json(url, retries=3):
    for i in range(retries):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=25) as r:
                return json.loads(r.read().decode("utf-8"))
        except Exception:
            time.sleep(1.5 * (i + 1))
    return None


def fetch_one(repo):
    out = {"repo": repo}
    d = get_json("https://ungh.cc/repos/" + repo)
    r = (d or {}).get("repo") if isinstance(d, dict) else None
    if not r:
        return None
    out["full_name"] = r.get("repo", repo)
    out["stars"] = r.get("stars", 0)
    out["forks"] = r.get("forks", 0)
    out["en"] = r.get("description") or ""
    out["pushed"] = (r.get("pushedAt") or "")[:10]
    out["owner"] = out["full_name"].split("/")[0]

    lg = get_json("https://img.shields.io/github/languages/top/%s.json" % repo)
    if isinstance(lg, dict):
        lang = (lg.get("label") or "").strip()
        if lang.lower() not in BAD:
            out["lang"] = LANG_FIX.get(lang.lower(), lang.title())

    lc = get_json("https://img.shields.io/github/license/%s.json" % repo)
    if isinstance(lc, dict):
        lic = (lc.get("value") or "").strip()
        if lic.lower() not in BAD:
            out["license"] = lic
    return out


def main():
    items, seen = [], set()
    for row in T:
        if row[0].lower() in seen:
            print("skip dup:", row[0])
            continue
        seen.add(row[0].lower())
        items.append(row)

    old = {}
    if os.path.exists(OLD_CACHE):
        old = json.load(open(OLD_CACHE, encoding="utf-8"))
    cache = {}
    if os.path.exists(CACHE):
        cache = json.load(open(CACHE, encoding="utf-8"))

    todo = [r[0] for r in items if r[0].lower() not in cache]
    print("need fetch:", len(todo), "cached:", len(cache))

    done = 0

    def work(repo):
        return repo, fetch_one(repo)

    with ThreadPoolExecutor(max_workers=6) as ex:
        for repo, res in ex.map(work, todo):
            done += 1
            if res:
                cache[repo.lower()] = res
            else:
                print("!! not found:", repo)
            if done % 20 == 0:
                print("  ...%d/%d" % (done, len(todo)))
                json.dump(cache, open(CACHE, "w", encoding="utf-8"), ensure_ascii=False)

    json.dump(cache, open(CACHE, "w", encoding="utf-8"), ensure_ascii=False)

    out = []
    for repo, name, desc, cat, plat, tip, pm in items:
        d = cache.get(repo.lower())
        if not d:
            print("dropped:", repo)
            continue
        o = old.get(repo.lower(), {})
        out.append({
            "repo": d.get("full_name", repo), "name": name, "desc": desc, "cat": cat,
            "plat": plat, "tip": tip, "pm": pm,
            "stars": d.get("stars", 0), "forks": d.get("forks", 0),
            "lang": d.get("lang", "") or o.get("language", ""),
            "license": d.get("license", "") or o.get("license", ""),
            "home": o.get("homepage", ""),
            "en": d.get("en", "") or o.get("description", ""),
            "topics": o.get("topics", []),
            "pushed": d.get("pushed", "") or (o.get("pushed_at") or "")[:10],
            "owner": d.get("owner", repo.split("/")[0]),
        })

    out.sort(key=lambda x: -x["stars"])
    payload = {
        "generated": time.strftime("%Y-%m-%d %H:%M"),
        "cats": [{"id": c[0], "name": c[1], "sub": c[2]} for c in CATS],
        "tools": out,
    }
    path = os.path.join(HERE, "data.js")
    with open(path, "w", encoding="utf-8") as f:
        f.write("window.KIT_DATA = ")
        json.dump(payload, f, ensure_ascii=False, indent=1)
        f.write(";\n")
    print("total tools:", len(out), "->", path)


if __name__ == "__main__":
    main()
