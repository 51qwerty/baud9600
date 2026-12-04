"""Generate category hub pages and root index from GLOBAL_CONTEXT['sidebar_nav']."""
import os

from nikola.plugin_categories import Task
from nikola import utils


HUB_STRINGS = {
    'en': {
        'tools_and_calculators': "tools and calculators",
        'other_categories': "Other tool categories",
        'home_title': "Baud 9600",
        'home_subtitle': "Select a category from the sidebar or click a category below.",
    },
    'es': {
        'tools_and_calculators': "herramientas y calculadoras",
        'other_categories': "Otras categorías de herramientas",
        'home_title': "Baud 9600",
        'home_subtitle': "Selecciona una categoría en la barra lateral o haz clic abajo.",
    },
    'de': {
        'tools_and_calculators': "Werkzeuge und Rechner",
        'other_categories': "Andere Werkzeug-Kategorien",
        'home_title': "Baud 9600",
        'home_subtitle': "Wählen Sie eine Kategorie in der Seitenleiste oder unten.",
    },
    'fr': {
        'tools_and_calculators': "outils et calculatrices",
        'other_categories': "Autres catégories d'outils",
        'home_title': "Baud 9600",
        'home_subtitle': "Sélectionnez une catégorie dans la barre latérale ou ci-dessous.",
    },
    'ja': {
        'tools_and_calculators': "ツールと計算機",
        'other_categories': "他のツールカテゴリ",
        'home_title': "Baud 9600",
        'home_subtitle': "サイドバーから、または下のカテゴリをクリックして選択してください。",
    },
    'zh_cn': {
        'tools_and_calculators': "工具与计算器",
        'other_categories': "其他工具类别",
        'home_title': "Baud 9600",
        'home_subtitle': "从侧边栏选择一个类别，或点击下方类别。",
    },
    'ar': {
        'tools_and_calculators': "أدوات وحاسبات",
        'other_categories': "فئات الأدوات الأخرى",
        'home_title': "Baud 9600",
        'home_subtitle': "اختر فئة من الشريط الجانبي أو انقر أدناه.",
    },
    'pt': {
        'tools_and_calculators': "ferramentas e calculadoras",
        'other_categories': "Outras categorias de ferramentas",
        'home_title': "Baud 9600",
        'home_subtitle': "Selecione uma categoria na barra lateral ou clique abaixo.",
    },
    'ru': {
        'tools_and_calculators': "инструменты и калькуляторы",
        'other_categories': "Другие категории инструментов",
        'home_title': "Baud 9600",
        'home_subtitle': "Выберите категорию в боковой панели или ниже.",
    },
    'it': {
        'tools_and_calculators': "strumenti e calcolatori",
        'other_categories': "Altre categorie di strumenti",
        'home_title': "Baud 9600",
        'home_subtitle': "Seleziona una categoria dalla barra laterale o sotto.",
    },
    'ko': {
        'tools_and_calculators': "도구 및 계산기",
        'other_categories': "다른 도구 카테고리",
        'home_title': "Baud 9600",
        'home_subtitle': "사이드바에서 카테고리를 선택하거나 아래에서 클릭하세요.",
    },
    'nl': {
        'tools_and_calculators': "tools en rekenmachines",
        'other_categories': "Andere tool-categorieën",
        'home_title': "Baud 9600",
        'home_subtitle': "Selecteer een categorie in de zijbalk of klik hieronder.",
    },
    'tr': {
        'tools_and_calculators': "araçlar ve hesaplayıcılar",
        'other_categories': "Diğer araç kategorileri",
        'home_title': "Baud 9600",
        'home_subtitle': "Kenar çubuğundan veya aşağıdan bir kategori seçin.",
    },
    'hi': {
        'tools_and_calculators': "उपकरण और कैलकुलेटर",
        'other_categories': "अन्य उपकरण श्रेणियाँ",
        'home_title': "Baud 9600",
        'home_subtitle': "साइडबार से एक श्रेणी चुनें या नीचे क्लिक करें।",
    },
}


def _strings_for(lang):
    """Return chrome strings for a language, falling back to English per missing key."""
    en = HUB_STRINGS['en']
    lang_strings = HUB_STRINGS.get(lang, {})
    return {k: lang_strings.get(k, v) for k, v in en.items()}


def _lang_path_segment(site, lang):
    """Return the URL/directory segment for a language, from TRANSLATIONS.

    TRANSLATIONS maps lang codes to paths like './zh' for zh_cn. We want
    the segment (e.g. 'zh') used in URLs and output paths, not the lang
    code itself.
    """
    if lang == site.config.get('DEFAULT_LANG'):
        return ''
    translations = site.config.get('TRANSLATIONS', {})
    raw = translations.get(lang, lang)
    return raw.lstrip('./').strip('/')


def _output_path(site, lang, url_fragment):
    output_dir = site.config.get('OUTPUT_FOLDER', 'output')
    seg = _lang_path_segment(site, lang)
    if not seg:
        return os.path.join(output_dir, url_fragment.strip('/'), 'index.html')
    return os.path.join(output_dir, seg, url_fragment.strip('/'), 'index.html')


def _permalink_for(site, lang, url_fragment):
    seg = _lang_path_segment(site, lang)
    if not seg:
        return url_fragment
    return '/' + seg + url_fragment


class CategoryHubs(Task):
    """Generate one hub page per (category, language), plus a root index."""

    name = "category_hubs"

    def gen_tasks(self):
        self.site.scan_posts()
        sidebar_nav = self.site.GLOBAL_CONTEXT.get('sidebar_nav', [])
        languages = list(self.site.config['TRANSLATIONS'].keys())
        default_lang = self.site.config['DEFAULT_LANG']

        for cat in sidebar_nav:
            for lang in languages:
                strings = _strings_for(lang)
                permalink = _permalink_for(self.site, lang, cat['url'])
                output_path = _output_path(self.site, lang, cat['url'])
                context = {
                    'title': cat['label'],
                    'description': f"{cat['count']} {strings['tools_and_calculators']}",
                    'permalink': permalink,
                    'lang': lang,
                    'translations': self.site.config['TRANSLATIONS'],
                    'sidebar_nav': sidebar_nav,
                    'post': None,
                    'hub_strings': strings,
                    'category_data': cat,
                }
                context.update(self.site.GLOBAL_CONTEXT)

                yield {
                    'basename': self.name,
                    'name': f"hub:{cat['url']}:{lang}",
                    'targets': [output_path],
                    'actions': [(self._render, [output_path, 'category_hub.tmpl', context])],
                    'clean': True,
                    'uptodate': [utils.config_changed({'cat': cat, 'lang': lang})],
                }

        # Root index pages (output/<lang>/index.html and output/index.html) are
        # owned by Nikola's render_taxonomies task for all languages — skip them
        # here to avoid duplicate-target conflicts.  Task 3.3 will hook into
        # Nikola's index template instead of generating a separate task.

    def _render(self, output_path, template_name, context):
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        self.site.render_template(template_name, output_path, context)
        return True
