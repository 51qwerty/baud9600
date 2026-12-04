import os
import re

from dataclasses import dataclass
from typing import Dict, List, Tuple, Iterable, Optional, Any
import requests

from bs4 import BeautifulSoup, NavigableString, Comment
from markdown_it import MarkdownIt

# -----------------------------
# CONFIG
# -----------------------------

LANGS: dict[str, str] = {
    "ar": "ar_SA.UTF-8",
    "az": "az_AZ.UTF-8",
    "bg": "bg_BG.UTF-8",
    "ca": "ca_ES.UTF-8",
    "cs": "cs_CZ.UTF-8",
    "da": "da_DK.UTF-8",
    "de": "de_DE.UTF-8",
    "el": "el_GR.UTF-8",
    "en": "en_US.UTF-8",
    "eo": "eo.UTF-8",
    "es": "es_ES.UTF-8",
    "et": "et_EE.UTF-8",
    "eu": "eu_ES.UTF-8",
    "fa": "fa_IR.UTF-8",
    "fi": "fi_FI.UTF-8",
    "fr": "fr_FR.UTF-8",
    "gl": "gl_ES.UTF-8",
    "he": "he_IL.UTF-8",
    "hi": "hi_IN.UTF-8",
    "hu": "hu_HU.UTF-8",
    "id": "id_ID.UTF-8",
    "it": "it_IT.UTF-8",
    "ja": "ja_JP.UTF-8",
    "ko": "ko_KR.UTF-8",
    "lt": "lt_LT.UTF-8",
    "nb": "nb_NO.UTF-8",
    "nl": "nl_NL.UTF-8",
    "pl": "pl_PL.UTF-8",
    "pt": "pt_PT.UTF-8",
    "ru": "ru_RU.UTF-8",
    "sk": "sk_SK.UTF-8",
    "sl": "sl_SI.UTF-8",
    "sq": "sq_AL.UTF-8",
    "sv": "sv_SE.UTF-8",
    "th": "th_TH.UTF-8",
    "tr": "tr_TR.UTF-8",
    "uk": "uk_UA.UTF-8",
    "ur": "ur_PK.UTF-8",
    "vi": "vi_VN.UTF-8",
    "zh_cn": "zh_CN.UTF-8",
    "zh_tw": "zh_TW.UTF-8",
}

INPUT_DIRS = ["articles", "tools"]

# LibreTranslate base URL (default port is commonly 5000)
LIBRETRANSLATE_URL = os.environ.get("LIBRETRANSLATE_URL", "http://192.168.1.8:5000")
LIBRETRANSLATE_API_KEY = os.environ.get("LIBRETRANSLATE_API_KEY")  # optional

# Keep these intact (common templating placeholders)
PLACEHOLDER_PATTERNS = [
    r"\{\{.*?\}\}",        # {{ var }}
    r"\{[0-9]+\}",         # {0}
    r"%\w",                # %s %d
    r"\$\{.*?\}",          # ${var}
    r"<%.*?%>",            # <% %>
]
PLACEHOLDER_RE = re.compile("|".join(PLACEHOLDER_PATTERNS))

# Add these safely to the top of your HTML section
BLOCK_TAGS = {'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'td', 'th', 'blockquote', 'div', 'section', 'article', 'aside', 'figcaption', 'dt', 'dd'}
SKIP_TAGS = {'script', 'style', 'code', 'pre', 'noscript', 'head', 'meta', 'link'}

# -----------------------------
# TRANSLATOR (LibreTranslate)
# -----------------------------

@dataclass
class Translator:
    base_url: str
    api_key: Optional[str] = None
    timeout_s: int = 60
    # Many LibreTranslate servers enforce a batch limit by COUNT of strings.
    # Start conservative; the code will still auto-split further if needed.
    max_items_per_request: int = 20

    def translate_batch(
        self,
        texts: List[str],
        target_lang_key: str,
        source_lang: str = "en",
        fmt: str = "text",
    ) -> List[str]:
        """
        Robust translation:
        - Attempts batching
        - If server doesn't support array q or returns wrong-length response,
          automatically splits into smaller batches and finally single-item calls.
        LibreTranslate /translate parameters documented here. :contentReference[oaicite:2]{index=2}
        Batch support exists in LibreTranslate, but is server-config dependent. :contentReference[oaicite:3]{index=3}
        """
        if not texts:
            return []

        target = map_to_libretranslate_code(target_lang_key)

        # First, try in reasonable-size chunks (count-limited)
        out: List[str] = []
        i = 0
        while i < len(texts):
            chunk = texts[i : i + self.max_items_per_request]
            translated_chunk = self._translate_chunk_adaptive(
                chunk, source_lang=source_lang, target=target, fmt=fmt
            )
            if len(translated_chunk) != len(chunk):
                # This should never happen now; defensive guard
                raise RuntimeError(
                    f"LibreTranslate returned {len(translated_chunk)} items for {len(chunk)} inputs."
                )
            out.extend(translated_chunk)
            i += len(chunk)

        return out

    def _translate_chunk_adaptive(self, chunk: List[str], source_lang: str, target: str, fmt: str) -> List[str]:
        if not chunk:
            return []
        """
        Try translating the whole chunk; if mismatch, split; if still mismatch, do singles.
        """
        # Try once as a batch (or single)
        try:
            translated = self._post_translate(chunk, source_lang, target, fmt)
            if len(translated) == len(chunk):
                return translated
        except requests.HTTPError as e:
            # If the server rejects big batches, we'll split and retry.
            # Some servers return 400 for batch limit exceeded. :contentReference[oaicite:4]{index=4}
            pass

        # If chunk is already size 1 and still mismatching, raise with debug
        if len(chunk) == 1:
            # Retry as a single string (not array) to accommodate servers that don't accept arrays.
            translated_single = self._post_translate(chunk[0], source_lang, target, fmt)
            if len(translated_single) != 1:
                raise RuntimeError(f"Unexpected LibreTranslate single-item response: {translated_single}")
            return translated_single

        # Split chunk into halves and recurse
        mid = len(chunk) // 2
        left = self._translate_chunk_adaptive(chunk[:mid], source_lang, target, fmt)
        right = self._translate_chunk_adaptive(chunk[mid:], source_lang, target, fmt)
        return left + right


    def _post_translate(self, q: Any, source_lang: str, target: str, fmt: str) -> List[str]:
        """
        POST /translate and normalize all known response shapes into List[str].
        Supports q as a string or list of strings.
        """
        url = self.base_url.rstrip("/") + "/translate"
        payload = {"q": q, "source": source_lang, "target": target, "format": fmt}
        if self.api_key:
            payload["api_key"] = self.api_key

        try:
            resp = requests.post(url, json=payload, timeout=self.timeout_s)
            resp.raise_for_status()
            data = resp.json()
        except Exception as e:
            # Re-raise with context to help debug connection/JSON issues
            raise RuntimeError(f"LibreTranslate request failed: {e}")

        # Handle cases where the server returns an error dictionary (even with 200 OK)
        if isinstance(data, dict) and "error" in data:
            raise RuntimeError(f"LibreTranslate API Error: {data.get('error')}")

        # --- NORMALIZE RESPONSES ---

        # Case 1: Input 'q' was a single string
        if isinstance(q, str):
            if isinstance(data, dict) and "translatedText" in data:
                # Return as a list of 1 to satisfy internal logic
                return [str(data["translatedText"])]
            # Fallback: if translation failed or returned null, return an empty string
            # This prevents the 'list index out of range' error in the caller.
            return [""]

        # Case 2: Input 'q' was a list (Batch)
        # Shape A: {"translatedText": ["text1", "text2"]}
        if isinstance(data, dict) and "translatedText" in data and isinstance(data["translatedText"], list):
            return [str(x) for x in data["translatedText"]]

        # Shape B: [{"translatedText": "text1"}, {"translatedText": "text2"}]
        if isinstance(data, list):
            out = []
            for item in data:
                if isinstance(item, dict) and "translatedText" in item:
                    out.append(str(item["translatedText"]))
                elif isinstance(item, str):
                    out.append(item)
                else:
                    # Fallback for corrupted/null entries in a batch
                    out.append("")
            return out

        # Case 3: Final Fallback
        # If the shape is completely unrecognized, return a list of empty strings 
        # matching the input length to avoid IndexErrors in _translate_chunk_adaptive.
        if isinstance(q, list):
            return [""] * len(q)
        
        return [""]


def map_to_libretranslate_code(lang_key: str) -> str:
    """
    Map your filename language keys to LibreTranslate language codes.
    LibreTranslate has aliases for Chinese: 'zh' (Simplified) and 'zt' (Traditional). :contentReference[oaicite:3]{index=3}
    """
    if lang_key == "zh_cn":
        return "zh"
    if lang_key == "zh_tw":
        return "zt"
    # Most others are standard 2-letter ISO codes already
    return lang_key

# -----------------------------
# GUARDRAILS
# -----------------------------

def protect_placeholders(text: str) -> tuple[str, dict[str, str]]:
    replacements: dict[str, str] = {}
    idx = 0

    def repl(m):
        nonlocal idx
        key = f"__PH_{idx}__"
        replacements[key] = m.group(0)
        idx += 1
        return key

    protected = PLACEHOLDER_RE.sub(repl, text)
    return protected, replacements

def restore_placeholders(text: str, replacements: dict[str, str]) -> str:
    for k, v in replacements.items():
        text = text.replace(k, v)
    return text

def split_batches(items: List[str], max_chars: int = 8000) -> List[List[str]]:
    """
    Conservative batching to avoid request size / timeouts.
    Adjust max_chars based on your LibreTranslate server performance.
    """
    batches: List[List[str]] = []
    current: List[str] = []
    cur_len = 0
    for s in items:
        # Always allow empty strings through
        slen = len(s)
        if cur_len + slen > max_chars and current:
            batches.append(current)
            current = []
            cur_len = 0
        current.append(s)
        cur_len += slen
    if current:
        batches.append(current)
    return batches

# -----------------------------
# HTML TRANSLATION
# -----------------------------

SKIP_TAGS = {"script", "style", "code", "pre", "noscript"}

def extract_html_text_nodes(soup: BeautifulSoup) -> List[NavigableString]:
    nodes: List[NavigableString] = []
    for element in soup.find_all(string=True):
        if isinstance(element, Comment):
            continue
        parent = element.parent
        if not parent or parent.name in SKIP_TAGS:
            continue
        text = str(element)
        if text.strip() == "":
            continue
        nodes.append(element)
    return nodes

def get_translatable_blocks(soup: BeautifulSoup) -> List[Any]:
    """Finds the highest-level block elements that contain text, preventing fragmentation of inline tags."""
    target_blocks = set()

    for element in soup.find_all(string=True):
        if isinstance(element, Comment) or not str(element).strip():
            continue

        current = element.parent
        valid_block = None

        # Walk up the tree to find the closest block container
        while current and current.name not in SKIP_TAGS and current.name != '[document]':
            if current.name in BLOCK_TAGS:
                valid_block = current
                break
            current = current.parent

        # If found, ensure it's not nested inside a skip tag (like <script> inside a <div>)
        if valid_block and not valid_block.find_parent(SKIP_TAGS):
            target_blocks.add(valid_block)
        elif not valid_block:
            # Fallback for loose text directly inside a non-block tag
            parent = element.parent
            if parent and parent.name not in SKIP_TAGS and not parent.find_parent(SKIP_TAGS):
                target_blocks.add(parent)

    # Deduplicate nested blocks: keep only the outermost block container
    final_blocks = []
    for block in target_blocks:
        if not any(ancestor in target_blocks for ancestor in block.parents):
            final_blocks.append(block)

    return final_blocks

def translate_html(content: str, translator: Translator, lang_key: str) -> str:
    # Use 'html.parser' instead of 'lxml' to avoid adding <html>/<body> tags
    soup = BeautifulSoup(content, "html.parser") 
    blocks = get_translatable_blocks(soup)

    original_texts = [block.decode_contents() for block in blocks]
    protected_texts = []
    placeholder_maps = []

    for t in original_texts:
        pt, pm = protect_placeholders(t)
        protected_texts.append(pt)
        placeholder_maps.append(pm)

    translated_protected = []
    for batch in split_batches(protected_texts):
        translated_protected.extend(
            translator.translate_batch(batch, target_lang_key=lang_key, source_lang="en", fmt="html")
        )

    for block, tprot, pmap in zip(blocks, translated_protected, placeholder_maps):
        translated_html = restore_placeholders(tprot, pmap)
        block.clear()
        # - PRevious line replaced with following 4 - block.append(BeautifulSoup(translated_html, "html.parser"))
        # Replace that line with:
        new_content = BeautifulSoup(translated_html, "html.parser")
        for node in new_content.contents:
            block.append(node)

    # Use formatter=None to prevent BS4 from adding weird indentation or escaping
    return soup.encode(formatter=None).decode("utf-8")

# -----------------------------
# MARKDOWN TRANSLATION
# -----------------------------

MD = MarkdownIt()

def translate_markdown(content: str, translator: Translator, lang_key: str) -> str:
    tokens = MD.parse(content)

    # Collect translatable strings, explicitly guarding against raw HTML and code
    items: List[Tuple[int, Any]] = []
    for tok in tokens:
        # 1. Skip entire raw HTML blocks and code fences
        if tok.type in {"fence", "code_block", "html_block"}:
            continue
        
        if tok.type == "inline" and tok.children:
            for c in tok.children:
                # 2. Skip inline HTML tags (like a <script> embedded in a paragraph)
                if c.type in {"html_inline", "code_inline"}:
                    continue
                # 3. Only grab genuine text
                if c.type == "text" and c.content.strip():
                    items.append((id(c), c))

    texts = [c.content for _, c in items]
    protected_texts = []
    placeholder_maps = []

    for t in texts:
        pt, pm = protect_placeholders(t)
        protected_texts.append(pt)
        placeholder_maps.append(pm)

    translated_protected: List[str] = []
    for batch in split_batches(protected_texts):
        translated_protected.extend(
            translator.translate_batch(batch, target_lang_key=lang_key, source_lang="en", fmt="text")
        )

    if len(translated_protected) != len(items):
        raise RuntimeError("Markdown guardrail: translated segment count mismatch.")

    translated_map: dict[int, str] = {}
    for (obj_id, _), tprot, pmap in zip(items, translated_protected, placeholder_maps):
        translated_map[obj_id] = restore_placeholders(tprot, pmap)

    # Write back
    for tok in tokens:
        if tok.type == "inline" and tok.children:
            for c in tok.children:
                if c.type == "text":
                    cid = id(c)
                    if cid in translated_map:
                        c.content = translated_map[cid]

    return MD.renderer.render(tokens, MD.options, {})

# -----------------------------
# FILE IO / NAMING
# -----------------------------

def output_path(input_path: str, lang_key: str) -> str:
    base, ext = os.path.splitext(input_path)
    return f"{base}.{lang_key}{ext}"

def should_skip_lang(lang_key: str) -> bool:
    return lang_key == "en"

def process_file(path: str, translator: Translator, langs: Iterable[str]) -> None:
    ext = os.path.splitext(path)[1].lower()
    if ext not in {".html", ".htm", ".md"}:
        return

    pending_translations = []
    for lang_key in langs:
        if should_skip_lang(lang_key): 
            continue
        out = output_path(path, lang_key)
        if not os.path.exists(out):
            pending_translations.append((lang_key, out))

    if not pending_translations:
        return

    with open(path, "r", encoding="utf-8") as f:
        full_content = f.read()

    # --- FIXED: Robust Nikola Metadata Extraction ---
    metadata = ""
    content_body = full_content

    # Work with a left-stripped view only for the "does it start with comment" test
    stripped = full_content.lstrip()

    # If file starts (ignoring leading whitespace/newlines) with an HTML comment, treat it as Nikola metadata
    if stripped.startswith("<!--"):
        # Find the end of the first HTML comment in the ORIGINAL string
        # (not in stripped), so slicing indices match full_content.
        comment_start_index = full_content.find("<!--")
        comment_end_index = full_content.find("-->", comment_start_index)

        if comment_end_index != -1:
            end_meta = comment_end_index + 3  # include the '-->'
            metadata = full_content[:end_meta]
            content_body = full_content[end_meta:]

            # Nikola fix: Force 'type: text' for HTML files (if not already present)
            if ext in {".html", ".htm"} and ".. type:" not in metadata:
                # Insert before the closing comment tag
                metadata = metadata[:-3] + "\n.. type: text\n-->"
    # ------------------------------------------------


    for lang_key, out in pending_translations:
        os.makedirs(os.path.dirname(out), exist_ok=True)
        print(f"Translating {path} to {lang_key}...")

        try:
            if ext in {".html", ".htm"}:
                translated = translate_html(content_body, translator, lang_key)
            elif ext == ".md":
                translated = translate_markdown(content_body, translator, lang_key)
            else:
                continue

            # --- 3. Write output with Metadata preserved ---
            with open(out, "w", encoding="utf-8") as f:
                # Join metadata and body with a clean newline
                f.write(metadata.strip() + "\n\n" + translated.lstrip())

            print(f"Wrote: {out}")
        except Exception as e:
            print(f"Error translating {path} to {lang_key}: {e}")

def walk_inputs(dirs: List[str]) -> List[str]:
    paths: List[str] = []
    # Create a set of suffixes to ignore (e.g., '.ar.md', '.es.html')
    # We include the dot to be precise
    lang_suffixes = {f".{lang}" for lang in LANGS.keys()}

    for d in dirs:
        for root, subdirs, files in os.walk(d):
            # Skip nested subdirs that mirror the parent (stale duplicate copies)
            subdirs[:] = [s for s in subdirs if s not in ('tools', 'articles')]
            for fn in files:
                ext = os.path.splitext(fn)[1].lower()
                if ext in {".html", ".htm", ".md"}:
                    # Check if the filename (minus extension) ends with one of our lang keys
                    # Example: 'guide.ar.md' -> base is 'guide.ar', extension is '.md'
                    base_name = os.path.splitext(fn)[0]
                    
                    # If the file ends with any of our language keys, it's a translation, so skip it
                    if any(base_name.endswith(suffix) for suffix in lang_suffixes):
                        continue
                        
                    paths.append(os.path.join(root, fn))
    return paths

def main():
    translator = Translator(base_url=LIBRETRANSLATE_URL, api_key=LIBRETRANSLATE_API_KEY)

    langs = list(LANGS.keys())
    files = walk_inputs(INPUT_DIRS)

    if not files:
        print("No input files found under articles/ or tools/")
        return

    print(f"LibreTranslate: {LIBRETRANSLATE_URL}")
    print(f"Files found: {len(files)}")
    print(f"Target languages: {len([l for l in langs if l != 'en'])}")

    for p in files:
        process_file(p, translator, langs)

if __name__ == "__main__":
    main()
