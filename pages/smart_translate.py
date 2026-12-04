import os
import ollama
from bs4 import BeautifulSoup, NavigableString
from pathlib import Path

# Configuration
SOURCE_DIRS = ["articles", "tools"]
MODEL_NAME = "qwen3.5:27b"
TRANSLATABLE_TAGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'label', 'option', 'th', 'td', 'li', 'span']


languages = {
    "ar": "ar_SA.UTF-8", "az": "az_AZ.UTF-8", "bg": "bg_BG.UTF-8",
    "ca": "ca_ES.UTF-8", "cs": "cs_CZ.UTF-8", "da": "da_DK.UTF-8",
    "de": "de_DE.UTF-8", "el": "el_GR.UTF-8", "eo": "eo.UTF-8",
    "es": "es_ES.UTF-8", "et": "et_EE.UTF-8", "eu": "eu_ES.UTF-8",
    "fa": "fa_IR.UTF-8", "fi": "fi_FI.UTF-8", "fr": "fr_FR.UTF-8",
    "gl": "gl_ES.UTF-8", "he": "he_IL.UTF-8", "hi": "hi_IN.UTF-8",
    "hu": "hu_HU.UTF-8", "id": "id_ID.UTF-8", "it": "it_IT.UTF-8",
    "ja": "ja_JP.UTF-8", "ko": "ko_KR.UTF-8", "lt": "lt_LT.UTF-8",
    "nb": "nb_NO.UTF-8", "nl": "nl_NL.UTF-8", "pl": "pl_PL.UTF-8",
    "pt": "pt_PT.UTF-8", "ru": "ru_RU.UTF-8", "sk": "sk_SK.UTF-8",
    "sl": "sl_SI.UTF-8", "sq": "sq_AL.UTF-8", "sv": "sv_SE.UTF-8",
    "th": "th_TH.UTF-8", "tr": "tr_TR.UTF-8", "uk": "uk_UA.UTF-8",
    "ur": "ur_PK.UTF-8", "vi": "vi_VN.UTF-8", "zh_cn": "zh_CN.UTF-8",
    "zh_tw": "zh_TW.UTF-8"
}

def translate_text(text, target_lang, lang_code):
    clean_text = text.strip()
    if not clean_text or len(clean_text) < 2:
        return text

    # THE RUTHLESS TECHNICAL PROMPT
    prompt = f"""
    ### INSTRUCTIONS:
    1. Translate the 'Source' text into {target_lang}.
    2. KEEP all alphanumeric codes, model numbers, and units (V, A, AWG, NEMA, RJ45) in their ORIGINAL English/Latin format.
    3. DO NOT SUMMARIZE. If the source is 'X - Y', the translation must be 'X - [Translated Y]'.
    4. Provide ONLY the translation. No introductory text.

    ### EXAMPLES:
    Source: "NEMA 5-15 (125V 15A) - Standard Household"
    Translation: "NEMA 5-15 (125V 15A) - قياسي منزلي"

    Source: "DB9 - RS-232 Serial"
    Translation: "DB9 - RS-232 تسلسلي"

    Source: "{clean_text}"
    Translation:
    """

    print(f"\n{'='*40}")
    print(f"🌐 [LANG: {lang_code}] ➡️  SOURCE: {clean_text}")

    try:
        # Use temperature 0 for maximum precision
        response = ollama.generate(
            model=MODEL_NAME, 
            prompt=prompt,
            options={'temperature': 0, 'num_predict': 100}
        )
        translated = response['response'].strip().split('\n')[0]
        
        # Guardrail: If Ollama returns a single word for a long string, it summarized.
        if len(clean_text.split()) > 3 and len(translated.split()) < 2:
             print(f"⚠️  Warning: Translation looks too short (possible summary).")

        print(f"✅ OLLAMA: {translated}")
        print(f"{'='*40}")
        return translated
    except Exception as e:
        print(f"❌ ERROR: {e}")
        return text


def process_html(soup, lang_name, lang_code):
    """Iterates through tags and triggers translation."""
    for tag_name in TRANSLATABLE_TAGS:
        for element in soup.find_all(tag_name):
            # Case 1: Direct text in tag
            if element.string and isinstance(element.string, NavigableString):
                translated = translate_text(element.string, lang_name, lang_code)
                element.string.replace_with(translated)
            
            # Case 2: Mixed content/nested tags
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
            if any(f".{l}." in file_name for l in languages.keys()): continue

            source_path = os.path.join(folder, file_name)
            with open(source_path, 'r', encoding='utf-8') as f:
                original_soup = BeautifulSoup(f, 'html.parser')

            for code, lang_name in languages.items():
                # Work on a fresh copy of the original for each language
                current_soup = BeautifulSoup(str(original_soup), 'html.parser')
                
                print(f"\n🚀 STARTING TRANSLATION: {file_name} -> {code}")
                process_html(current_soup, lang_name, code)

                new_file = f"{Path(file_name).stem}.{code}.html"
                new_path = os.path.join(folder, new_file)
                with open(new_path, 'w', encoding='utf-8') as f:
                    f.write(current_soup.prettify(formatter="html"))

if __name__ == "__main__":
    run_translation()


