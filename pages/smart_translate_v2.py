import os
import re
import ollama
from bs4 import BeautifulSoup, NavigableString
from pathlib import Path

# Configuration
SOURCE_DIRS = ["articles", "tools"]
MODEL_NAME = "qwen3.5:27b"
TRANSLATABLE_TAGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'label', 'option', 'th', 'td', 'li', 'span']

languages = {
    "ar": "Arabic", "az": "Azerbaijani", "bg": "Bulgarian",
    "ca": "Catalan", "cs": "Czech", "da": "Danish",
    "de": "German", "el": "Greek", "eo": "Esperanto",
    "es": "Spanish", "et": "Estonian", "eu": "Basque",
    "fa": "Persian", "fi": "Finnish", "fr": "French",
    "gl": "Galician", "he": "Hebrew", "hi": "Hindi",
    "hu": "Hungarian", "id": "Indonesian", "it": "Italian",
    "ja": "Japanese", "ko": "Korean", "lt": "Lithuanian",
    "nb": "Norwegian", "nl": "Dutch", "pl": "Polish",
    "pt": "Portuguese", "ru": "Russian", "sk": "Slovak",
    "sl": "Slovenian", "sq": "Albanian", "sv": "Swedish",
    "th": "Thai", "tr": "Turkish", "uk": "Ukrainian",
    "ur": "Urdu", "vi": "Vietnamese", "zh_cn": "Chinese (Simplified)",
    "zh_tw": "Chinese (Traditional)"
}

def translate_text(text, target_lang, lang_code):
    clean_text = text.strip()
    
    # 1. Skip very short strings
    if not clean_text or len(clean_text) < 2:
        return text

    # 2. REGEX FILTER: Skip AI if text is only technical codes/units
    # Matches strings like "L6-50", "250V 50A", "2 AWG", "RJ45"
    tech_pattern = r'^[A-Z0-9\-\(\)\s/.]+(V|A|AWG|NEMA|P|R|C|DB|RJ|T568[AB])*$'
    if re.match(tech_pattern, clean_text, re.IGNORECASE) and not re.search(r'[a-z]{4,}', clean_text):
        return clean_text

    # 3. MINIMALIST PROMPT: Prevents "Template Echoing"
    prompt = f"""Task: Translate technical text to {target_lang}.
Rules:
- provide pure translation. any added text, summary, explination will be viewed as a failure.
- Keep NEMA, AWG, V, A, and technical codes in English.
- No intro text. No explanations.
- If it is only a code, return it exactly.

Examples:
English: NEMA 5-15 (125V) - Standard
{target_lang}: NEMA 5-15 (125V) - قياسي

English: {clean_text}
{target_lang}:"""

    print(f"\n{'='*40}")
    print(f"🌐 [LANG: {lang_code}] ➡️  SOURCE: {clean_text}")

    try:
        # 4. DETERMINISTIC GENERATION
        response = ollama.generate(
            model=MODEL_NAME,
            prompt=prompt,
            options={
                'temperature': 0, 
                'stop': ['English:', '\n', '###'] # Force stop if AI rambles
            }
        )
        
        translated = response['response'].strip()

        # 5. CLEANUP: Remove language label if AI included it
        label_prefix = f"{target_lang}:"
        if translated.startswith(label_prefix):
            translated = translated[len(label_prefix):].strip()

        # 6. ECHO PROTECTION
        if "English:" in translated or "Task:" in translated:
            print(f"⚠️  Ollama Echoed Prompt. Reverting to source.")
            return clean_text

        print(f"✅ OLLAMA: {translated}")
        print(f"{'='*40}")
        return translated

    except Exception as e:
        print(f"❌ ERROR: {e}")
        return text

def process_html(soup, lang_name, lang_code):
    for tag_name in TRANSLATABLE_TAGS:
        for element in soup.find_all(tag_name):
            if element.string and isinstance(element.string, NavigableString):
                translated = translate_text(element.string, lang_name, lang_code)
                element.string.replace_with(translated)
            elif not element.string and element.contents:
                for child in element.children:
                    if isinstance(child, NavigableString) and child.strip():
                        translated = translate_text(child, lang_name, lang_code)
                        child.replace_with(translated)

def run_translation():
    for folder in SOURCE_DIRS:
        if not os.path.exists(folder): continue

        for file_name in os.listdir(folder):
            if not file_name.endswith('.html'): continue
            # Avoid re-translating already translated files
            if any(f".{l}." in file_name for l in languages.keys()): continue

            source_path = os.path.join(folder, file_name)
            print(f"\n📂 READING FILE: {source_path}")
            
            with open(source_path, 'r', encoding='utf-8') as f:
                original_soup = BeautifulSoup(f, 'html.parser')

            for code, lang_name in languages.items():
                new_file = f"{Path(file_name).stem}.{code}.html"
                new_path = os.path.join(folder, new_file)
                
                if os.path.exists(new_path):
                    continue

                current_soup = BeautifulSoup(str(original_soup), 'html.parser')
                print(f"\n🚀 STARTING TRANSLATION: {file_name} -> {code}")
                process_html(current_soup, lang_name, code)

                with open(new_path, 'w', encoding='utf-8') as f:
                    f.write(current_soup.prettify(formatter="html"))

if __name__ == "__main__":
    run_translation()
