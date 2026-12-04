import os
import ollama
from pathlib import Path

# Configurable settings
SOURCE_DIRS = ["articles", "tools"]  # Add your directory names here
MODEL_NAME = "llama3.1:8b"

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

def translate_content(content, target_lang, file_type):
    prompt = f"""
    Translate the following {file_type} content into {target_lang}.
    RETAIN ALL {file_type.upper()} TAGS, MARKDOWN SYNTAX, AND LINKS.
    Only translate the visible text. Do not add commentary.
    
    Content:
    {content}
    """
    try:
        response = ollama.generate(model=MODEL_NAME, prompt=prompt)
        return response['response']
    except Exception as e:
        print(f"Error during translation: {e}")
        return None

def process_directories():
    for folder in SOURCE_DIRS:
        if not os.path.exists(folder):
            print(f"Directory '{folder}' not found. Skipping...")
            continue
            
        print(f"--- Processing Directory: {folder} ---")
        
        # Get all .md and .html files in the specific folder
        files = [f for f in os.listdir(folder) if f.endswith(('.html', '.md'))]
        
        for file_name in files:
            # Skip files that already have a language code to prevent re-translation
            if any(f".{lang}." in file_name for lang in languages.keys()):
                continue
            
            file_path = os.path.join(folder, file_name)
            p = Path(file_path)
            
            print(f"Translating source: {file_name}")
            
            with open(file_path, 'r', encoding='utf-8') as f:
                original_content = f.read()
            
            file_ext_label = "Markdown" if file_name.endswith('.md') else "HTML"
            
            for lang_code, locale in languages.items():
                new_file_name = f"{p.stem}.{lang_code}{p.suffix}"
                new_file_path = os.path.join(folder, new_file_name)
                
                if os.path.exists(new_file_path):
                    continue

                print(f"  -> Generating {lang_code}...")
                translated_text = translate_content(original_content, locale, file_ext_label)
                
                if translated_text:
                    with open(new_file_path, 'w', encoding='utf-8') as f:
                        f.write(translated_text)

if __name__ == "__main__":
    process_directories()
