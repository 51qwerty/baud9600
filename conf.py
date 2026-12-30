# -*- coding: utf-8 -*-
import json
import os
import time

# !! This is the configuration of Nikola. !! #
# !!  You should edit it to your liking.  !! #


# ! Some settings can be different in different languages.
# ! A comment stating (translatable) is used to denote those.
# ! There are two ways to specify a translatable setting:
# ! (a) BLOG_TITLE = "My Blog"
# ! (b) BLOG_TITLE = {"en": "My Blog", "es": "Mi Blog"}
# ! Option (a) is used when you don't want that setting translated.
# ! Option (b) is used for settings that are different in different languages.


# Data about this site
BLOG_AUTHOR = "Baud9600"  # (translatable)
BLOG_TITLE = "Baud 9600"  # (translatable)
# This is the main URL for your site. It will be used
# in a prominent link. Don't forget the protocol (http/https)!
SITE_URL = "https://www.baud9600.com/"
# This is the URL where Nikola's output will be deployed.
# If not set, defaults to SITE_URL
# BASE_URL = "http://www.baud9600.com/"
BLOG_EMAIL = ""
BLOG_DESCRIPTION = "Free online networking tools and reference articles for engineers. BGP, DNS, STP, TCP/IP, WiFi RF calculators, packet analyzers, and CLI references."  # (translatable)

# Nikola is multilingual!
#
# Currently supported languages are:
#
# en        English
# af        Afrikaans
# ar        Arabic
# az        Azerbaijani
# bg        Bulgarian
# bs        Bosnian
# ca        Catalan
# cs        Czech [ALTERNATIVELY cz]
# da        Danish
# de        German
# el        Greek [NOT gr]
# eo        Esperanto
# es        Spanish
# et        Estonian
# eu        Basque
# fa        Persian
# fi        Finnish
# fr        French
# fur       Friulian
# gl        Galician
# he        Hebrew
# hi        Hindi
# hr        Croatian
# hu        Hungarian
# ia        Interlingua
# id        Indonesian
# it        Italian
# ja        Japanese [NOT jp]
# ko        Korean
# lt        Lithuanian
# mi        Maori
# ml        Malayalam
# mr        Marathi
# nb        Norwegian (Bokmål)
# nl        Dutch
# oc        Occitan
# pa        Punjabi
# pl        Polish
# pt        Portuguese
# pt_br     Portuguese (Brazil)
# ru        Russian
# sk        Slovak
# sl        Slovene
# sq        Albanian
# sr        Serbian (Cyrillic)
# sr_latin  Serbian (Latin)
# sv        Swedish
# te        Telugu
# th        Thai
# tr        Turkish [NOT tr_TR]
# uk        Ukrainian
# ur        Urdu
# vi        Vietnamese
# zh_cn     Chinese (Simplified)
# zh_tw     Chinese (Traditional)
#
# If you want to use Nikola with a non-supported language you have to provide
# a module containing the necessary translations
# (cf. the modules at nikola/data/themes/base/messages/).
# If a specific post is not translated to a language, then the version
# in the default language will be shown instead.

# What is the default language?
DEFAULT_LANG = "en"

# What other languages do you have?
# The format is {"translationcode" : "path/to/translation" }
# the path will be used as a prefix for the generated pages location
TRANSLATIONS = {
    DEFAULT_LANG: "",       # English (default) - root path
    # Original 14 languages
    "ar": "./ar",          # Arabic (RTL)
    "de": "./de",          # German
    "es": "./es",          # Spanish
    "fr": "./fr",          # French
    "hi": "./hi",          # Hindi
    "id": "./id",          # Indonesian
    "it": "./it",          # Italian
    "ja": "./ja",          # Japanese
    "ko": "./ko",          # Korean
    "nl": "./nl",          # Dutch
    "pt": "./pt",          # Portuguese
    "ru": "./ru",          # Russian
    "tr": "./tr",          # Turkish
    "zh_cn": "./zh",       # Chinese Simplified
    # NEW: 27 additional languages
    "az": "./az",          # Azerbaijani
    "bg": "./bg",          # Bulgarian
    "ca": "./ca",          # Catalan
    "cs": "./cs",          # Czech
    "da": "./da",          # Danish
    "el": "./el",          # Greek
    "eo": "./eo",          # Esperanto
    "et": "./et",          # Estonian
    "eu": "./eu",          # Basque
    "fa": "./fa",          # Persian (RTL)
    "fi": "./fi",          # Finnish
    "gl": "./gl",          # Galician
    "he": "./he",          # Hebrew (RTL)
    "hu": "./hu",          # Hungarian
    "lt": "./lt",          # Lithuanian
    "nb": "./nb",          # Norwegian Bokmål
    "pl": "./pl",          # Polish
    "sk": "./sk",          # Slovak
    "sl": "./sl",          # Slovenian
    "sq": "./sq",          # Albanian
    "sv": "./sv",          # Swedish
    "th": "./th",          # Thai
    "uk": "./uk",          # Ukrainian
    "ur": "./ur",          # Urdu (RTL)
    "vi": "./vi",          # Vietnamese
    "zh_tw": "./zh_tw",    # Chinese Traditional
}

# What will translated input files be named like?

# If you have a page something.rst, then something.pl.rst will be considered
# its Polish translation.
#     (in the above example: path == "something", ext == "rst", lang == "pl")
# this pattern is also used for metadata:
#     something.meta -> something.pl.meta

TRANSLATIONS_PATTERN = '{path}.{lang}.{ext}'

# Links for the sidebar / navigation bar.  (translatable)
# This is a dict.  The keys are languages, and values are tuples.
#
# For regular links:
#     ('https://getnikola.com/', 'Nikola Homepage')
#
# For submenus:
#     (
#         (
#             ('https://apple.com/', 'Apple'),
#             ('https://orange.com/', 'Orange'),
#         ),
#         'Fruits'
#     )
#
# WARNING: Support for submenus is theme-dependent.
#          Only one level of submenus is supported.
# WARNING: Some themes, including the default Bootstrap 4 theme,
#          may present issues if the menu is too large.
#          (in Bootstrap, the navbar can grow too large and cover contents.)
# WARNING: If you link to directories, make sure to follow
#          ``STRIP_INDEXES``.  If it’s set to ``True``, end your links
#          with a ``/``, otherwise end them with ``/index.html`` — or
#          else they won’t be highlighted when active.


# Alternative navigation links. Works the same way NAVIGATION_LINKS does,
# although themes may not always support them. (translatable)
# (Bootstrap 4: right-side of navbar, Bootblog 4: right side of title)
NAVIGATION_ALT_LINKS = {
    DEFAULT_LANG: ()
}

# Name of the theme to use.
THEME = "baud9600-refresh"
TEMPLATE_ENGINE = "jinja"

# A theme color. In default themes, it might be displayed by some browsers as
# the browser UI color (eg. Chrome on Android). Other themes might also use it
# as an accent color (the default ones don’t). Must be a HEX value.
THEME_COLOR = '#5670d4'

# Theme configuration. Fully theme-dependent. (translatable)
# Samples for bootblog4 (enabled) and bootstrap4 (commented) follow.
# bootblog4 supports: featured_large featured_small featured_on_mobile
#                     featured_large_image_on_mobile featured_strip_html sidebar
# bootstrap4 supports: navbar_light (defaults to False)
#                      navbar_custom_bg (defaults to '')

# Config for bootblog4:
THEME_CONFIG = {
    DEFAULT_LANG: {
        # Show the latest featured post in a large box, with the previewimage as its background.
        'featured_large': False,
        # Show the first (remaining) two featured posts in small boxes.
        'featured_small': False,
        # Show featured posts on mobile.
        'featured_on_mobile': True,
        # Show image in `featured_large` on mobile.
        # `featured_small` displays them only on desktop.
        'featured_large_image_on_mobile': True,
        # Strip HTML from featured post text.
        'featured_strip_html': False,
        # Contents of the sidebar, If empty, the sidebar is not displayed.
        'sidebar': ''
    }
}
# Config for bootstrap4:
# THEME_CONFIG = {
#     DEFAULT_LANG: {
#         # Use a light navbar with dark text. Defaults to False.
#         'navbar_light': False,
#         # Use a custom navbar color. If unset, 'navbar_light' sets text +
#         # background color. If set, navbar_light controls only background
#         # color. Supported values: bg-dark, bg-light, bg-primary, bg-secondary,
#         # bg-success, bg-danger, bg-warning, bg-info, bg-white, bg-transparent.
#         'navbar_custom_bg': '',
#     }
# }

# POSTS and PAGES contains (wildcard, destination, template) tuples.
# (translatable)
#
# The wildcard is used to generate a list of source files
# (whatever/thing.rst, for example).
#
# That fragment could have an associated metadata file (whatever/thing.meta),
# and optionally translated files (example for Spanish, with code "es"):
#     whatever/thing.es.rst and whatever/thing.es.meta
#
#     This assumes you use the default TRANSLATIONS_PATTERN.
#
# From those files, a set of HTML fragment files will be generated:
# cache/whatever/thing.html (and maybe cache/whatever/thing.html.es)
#
# These files are combined with the template to produce rendered
# pages, which will be placed at
# output/TRANSLATIONS[lang]/destination/pagename.html
#
# where "pagename" is the "slug" specified in the metadata file.
# The page might also be placed in /destination/pagename/index.html
# if PRETTY_URLS are enabled.
#
# The difference between POSTS and PAGES is that POSTS are added
# to feeds, indexes, tag lists and archives and are considered part
# of a blog, while PAGES are just independent HTML pages.
#
# Finally, note that destination can be translated, i.e. you can
# specify a different translation folder per language. Example:
#     PAGES = (
#         ("pages/*.rst", {"en": "pages", "de": "seiten"}, "page.tmpl"),
#         ("pages/*.md", {"en": "pages", "de": "seiten"}, "page.tmpl"),
#     )

POSTS = (
    ("posts/*.rst", "posts", "post.tmpl"),
    ("posts/*.md", "posts", "post.tmpl"),
    ("posts/*.txt", "posts", "post.tmpl"),
    ("posts/*.html", "posts", "post.tmpl"),
)
PAGES = (
    # Category-prefixed tools/articles (Stage 4 URL restructure)
    ("pages/ethernet-ip/*.html", "ethernet-ip", "story.tmpl"),
    ("pages/ethernet-ip/*.md",   "ethernet-ip", "story.tmpl"),
    ("pages/ethernet-ip/*.rst",  "ethernet-ip", "story.tmpl"),
    ("pages/performance/*.html", "performance", "story.tmpl"),
    ("pages/performance/*.md",   "performance", "story.tmpl"),
    ("pages/performance/*.rst",  "performance", "story.tmpl"),
    ("pages/services-utilities/*.html", "services-utilities", "story.tmpl"),
    ("pages/services-utilities/*.md",   "services-utilities", "story.tmpl"),
    ("pages/services-utilities/*.rst",  "services-utilities", "story.tmpl"),
    ("pages/wireless/*.html",    "wireless",    "story.tmpl"),
    ("pages/wireless/*.md",      "wireless",    "story.tmpl"),
    ("pages/wireless/*.rst",     "wireless",    "story.tmpl"),
    ("pages/hardware/*.html",    "hardware",    "story.tmpl"),
    ("pages/hardware/*.md",      "hardware",    "story.tmpl"),
    ("pages/hardware/*.rst",     "hardware",    "story.tmpl"),
    ("pages/security/*.html",    "security",    "story.tmpl"),
    ("pages/security/*.md",      "security",    "story.tmpl"),
    ("pages/security/*.rst",     "security",    "story.tmpl"),
    ("pages/sys-admin/*.html",   "sys-admin",   "story.tmpl"),
    ("pages/sys-admin/*.md",     "sys-admin",   "story.tmpl"),
    ("pages/sys-admin/*.rst",    "sys-admin",   "story.tmpl"),
    ("pages/articles/*.html",    "articles",    "story.tmpl"),
    ("pages/articles/*.md",      "articles",    "story.tmpl"),
    ("pages/articles/*.rst",     "articles",    "story.tmpl"),
    # Anything left at pages/ root (e.g. pages/index.rst) keeps prior behavior
    ("pages/*.rst",  "pages", "story.tmpl"),
    ("pages/*.md",   "pages", "story.tmpl"),
    ("pages/*.txt",  "pages", "story.tmpl"),
    ("pages/*.html", "pages", "story.tmpl"),
)


# Below this point, everything is optional

# Post's dates are considered in UTC by default, if you want to use
# another time zone, please set TIMEZONE to match. Check the available
# list from Wikipedia:
# https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
# (e.g. 'Europe/Zurich')
# Also, if you want to use a different time zone in some of your posts,
# you can use the ISO 8601/RFC 3339 format (ex. 2012-03-30T23:00:00+02:00)
TIMEZONE = "UTC"

# If you want to use ISO 8601 (also valid RFC 3339) throughout Nikola
# (especially in new_post), set this to True.
# Note that this does not affect DATE_FORMAT.
# FORCE_ISO8601 = False

# Date format used to display post dates. (translatable)
# Used by babel.dates, CLDR style..
# https://cldr.unicode.org/translation/date-time/date-time-symbols
# https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table
# You can also use 'full', 'long', 'medium', or 'short'
DATE_FORMAT = {
    "ar": "d MMMM yyyy",
    "az": "d MMMM yyyy",
    "bg": "d MMMM yyyy",
    "ca": "d MMMM yyyy",
    "cs": "d. MMMM yyyy",
    "da": "d. MMMM yyyy",
    "de": "d. MMMM yyyy",
    "el": "d MMMM yyyy",
    "en": "MMMM d, yyyy",  # January 15, 2026
    "eo": "d MMMM yyyy",
    "es": "d 'de' MMMM 'de' yyyy",  # 15 de enero de 2026
    "et": "d. MMMM yyyy",
    "eu": "yyyy'(e)ko' MMMM d",
    "fa": "d MMMM yyyy",
    "fi": "d. MMMM yyyy",
    "fr": "d MMMM yyyy",
    "gl": "d 'de' MMMM 'de' yyyy",  # 15 de enero de 2026
    "he": "d MMMM yyyy",
    "hi": "d MMMM yyyy",
    "hu": "yyyy. MMMM d.",
    "id": "d MMMM yyyy",
    "it": "d MMMM yyyy",
    "ja": "yyyy'年'M'月'd'日'",  # 2026年1月15日
    "ko": "yyyy'년 'M'월 'd'일'",  # 2026년 1월 15일
    "lt": "yyyy 'm.' MMMM d 'd.'",
    "nb": "d. MMMM yyyy",
    "nl": "d MMMM yyyy",
    "pl": "d MMMM yyyy",
    "pt": "d 'de' MMMM 'de' yyyy",  # 15 de enero de 2026
    "ru": "d MMMM yyyy 'г.'",  # 15 января 2026 г.
    "sk": "d. MMMM yyyy",
    "sl": "d. MMMM yyyy",
    "sq": "d MMMM yyyy",
    "sv": "d MMMM yyyy",
    "th": "d MMMM yyyy",
    "tr": "d MMMM yyyy",
    "uk": "d MMMM yyyy 'р.'",  # 15 січня 2026 р.
    "ur": "d MMMM yyyy",
    "vi": "d MMMM yyyy",
    "zh_cn": "yyyy'年'M'月'd'日'",  # 2026年1月15日
    "zh_tw": "yyyy'年'M'月'd'日'",  # 2026年1月15日
}

# }

# Date fanciness.
#
# 0 = using DATE_FORMAT and TIMEZONE (without JS)
# 1 = using LUXON_DATE_FORMAT and local user time (JS, using Luxon)
# 2 = using a string like “2 days ago” (JS, using Luxon)
#
# Your theme must support it, Bootstrap already does.
# DATE_FANCINESS = 0

# Customize the locale/region used for a language.
# For example, to use British instead of US English: LOCALES = {'en': 'en_GB'}
LOCALES = {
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
LOCALES = {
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

# One or more folders containing files to be copied as-is into the output.
# The format is a dictionary of {source: relative destination}.
# Default is:
# FILES_FOLDERS = {'files': ''}
# Which means copy 'files' into 'output'

# One or more folders containing code listings to be processed and published on
# the site. The format is a dictionary of {source: relative destination}.
# Default is:
# LISTINGS_FOLDERS = {'listings': 'listings'}
# Which means process listings from 'listings' into 'output/listings'

# A mapping of languages to file-extensions that represent that language.
# Feel free to add or delete extensions to any list, but don't add any new
# compilers unless you write the interface for it yourself.
#
# The default compiler for `new_post` is the first entry in the POSTS tuple.
#
# 'rest' is reStructuredText
# 'markdown' is Markdown
# 'html' assumes the file is HTML and just copies it
COMPILERS = {
    "rest": ['.rst', '.txt'],
    "markdown": ['.md', '.mdown', '.markdown'],
    "textile": ['.textile'],
    "txt2tags": ['.t2t'],
    "bbcode": ['.bb'],
    "wiki": ['.wiki'],
    "ipynb": ['.ipynb'],
    "html": ['.html', '.htm'],
    # PHP files are rendered the usual way (i.e. with the full templates).
    # The resulting files have .php extensions, making it possible to run
    # them without reconfiguring your server to recognize them.
    "php": ['.php'],
    # Pandoc detects the input from the source filename
    # but is disabled by default as it would conflict
    # with many of the others.
    # "pandoc": ['.rst', '.md', '.txt'],
}

# Enable reST directives that insert the contents of external files such
# as "include" and "raw." This maps directly to the docutils file_insertion_enabled
# config. See: https://docutils.sourceforge.io/docs/user/config.html#file-insertion-enabled
# REST_FILE_INSERTION_ENABLED = True

# Create by default posts in one file format?
# Set to False for two-file posts, with separate metadata.
# ONE_FILE_POSTS = True

# Preferred metadata format for new posts
# "Nikola": reST comments, wrapped in a HTML comment if needed (default)
# "YAML": YAML wrapped in "---"
# "TOML": TOML wrapped in "+++"
# "Pelican": Native markdown metadata or reST docinfo fields. Nikola style for other formats.
# METADATA_FORMAT = "Nikola"

# Use date-based path when creating posts?
# Can be enabled on a per-post basis with `nikola new_post -d`.
# The setting is ignored when creating pages.
# NEW_POST_DATE_PATH = False

# What format to use when creating posts with date paths?
# Default is '%Y/%m/%d', other possibilities include '%Y' or '%Y/%m'.
# NEW_POST_DATE_PATH_FORMAT = '%Y/%m/%d'

# If this is set to True, the DEFAULT_LANG version will be displayed for
# untranslated posts.
# If this is set to False, then posts that are not translated to a language
# LANG will not be visible at all in the pages in that language.
SHOW_UNTRANSLATED_POSTS = True

# Nikola supports logo display.  If you have one, you can put the URL here.
# Final output is <img src="LOGO_URL" id="logo" alt="BLOG_TITLE">.
# The URL may be relative to the site root.
# LOGO_URL = ''

# When linking posts to social media, Nikola provides Open Graph metadata
# which is used to show a nice preview. This includes an image preview
# taken from the post's previewimage metadata field.
# This option lets you use an image to be used if the post doesn't have it.
# The default is None, valid values are URLs or output paths like
# "/images/foo.jpg"
# DEFAULT_PREVIEW_IMAGE = None

# If you want to hide the title of your website (for example, if your logo
# already contains the text), set this to False.
# Note: if your logo is a SVG image, and you set SHOW_BLOG_TITLE = False,
# you should explicitly set a height for #logo in CSS.
# SHOW_BLOG_TITLE = True

# Paths for different autogenerated bits. These are combined with the
# translation paths.

# Final locations are:
# output / TRANSLATION[lang] / TAG_PATH / index.html (list of tags)
# output / TRANSLATION[lang] / TAG_PATH / tag.html (list of posts for a tag)
# output / TRANSLATION[lang] / TAG_PATH / tag RSS_EXTENSION (RSS feed for a tag)
# (translatable)
# TAG_PATH = "categories"

# By default, the list of tags is stored in
#     output / TRANSLATION[lang] / TAG_PATH / index.html
# (see explanation for TAG_PATH). This location can be changed to
#     output / TRANSLATION[lang] / TAGS_INDEX_PATH
# with an arbitrary relative path TAGS_INDEX_PATH.
# (translatable)
# TAGS_INDEX_PATH = "tags.html"

# If TAG_PAGES_ARE_INDEXES is set to True, each tag's page will contain
# the posts themselves. If set to False, it will be just a list of links.
# TAG_PAGES_ARE_INDEXES = False

# Set descriptions for tag pages to make them more interesting. The
# default is no description. The value is used in the meta description
# and displayed underneath the tag list or index page’s title.
# (translatable)
# TAG_DESCRIPTIONS = {
#    DEFAULT_LANG: {
#        "blogging": "Meta-blog posts about blogging.",
#        "open source": "My contributions to my many, varied, ever-changing, and eternal libre software projects."
#    },
# }

# Set special titles for tag pages. The default is "Posts about TAG".
# (translatable)
# TAG_TITLES = {
#    DEFAULT_LANG: {
#        "blogging": "Meta-posts about blogging",
#        "open source": "Posts about open source software"
#    },
# }

# If you do not want to display a tag publicly, you can mark it as hidden.
# The tag will not be displayed on the tag list page and posts.
# Tag pages will still be generated.
HIDDEN_TAGS = ['mathjax']

# Only include tags on the tag list/overview page if there are at least
# TAGLIST_MINIMUM_POSTS number of posts or more with every tag. Every tag
# page is still generated, linked from posts, and included in the sitemap.
# However, more obscure tags can be hidden from the tag index page.
# TAGLIST_MINIMUM_POSTS = 1

# A list of dictionaries specifying tags which translate to each other.
# Format: a list of dicts {language: translation, language2: translation2, …}
# For example:
#   [
#     {'en': 'private', 'de': 'Privat'},
#     {'en': 'work', 'fr': 'travail', 'de': 'Arbeit'},
#   ]
# TAG_TRANSLATIONS = []

# If set to True, a tag in a language will be treated as a translation
# of the literally same tag in all other languages. Enable this if you
# do not translate tags, for example.
TAG_TRANSLATIONS_ADD_DEFAULTS = True

# Final locations are:
# output / TRANSLATION[lang] / CATEGORY_PATH / index.html (list of categories)
# output / TRANSLATION[lang] / CATEGORY_PATH / CATEGORY_PREFIX category.html (list of posts for a category)
# output / TRANSLATION[lang] / CATEGORY_PATH / CATEGORY_PREFIX category RSS_EXTENSION (RSS feed for a category)
# (translatable)
# CATEGORY_PATH = "categories"
# CATEGORY_PREFIX = "cat_"

# By default, the list of categories is stored in
#     output / TRANSLATION[lang] / CATEGORY_PATH / index.html
# (see explanation for CATEGORY_PATH). This location can be changed to
#     output / TRANSLATION[lang] / CATEGORIES_INDEX_PATH
# with an arbitrary relative path CATEGORIES_INDEX_PATH.
# (translatable)
# CATEGORIES_INDEX_PATH = "categories.html"

# If CATEGORY_ALLOW_HIERARCHIES is set to True, categories can be organized in
# hierarchies. For a post, the whole path in the hierarchy must be specified,
# using a forward slash ('/') to separate paths. Use a backslash ('\') to escape
# a forward slash or a backslash (i.e. '\//\\' is a path specifying the
# subcategory called '\' of the top-level category called '/').
CATEGORY_ALLOW_HIERARCHIES = False
# If CATEGORY_OUTPUT_FLAT_HIERARCHY is set to True, the output written to output
# contains only the name of the leaf category and not the whole path.
CATEGORY_OUTPUT_FLAT_HIERARCHY = False

# If CATEGORY_PAGES_ARE_INDEXES is set to True, each category's page will contain
# the posts themselves. If set to False, it will be just a list of links.
# CATEGORY_PAGES_ARE_INDEXES = False

# Set descriptions for category pages to make them more interesting. The
# default is no description. The value is used in the meta description
# and displayed underneath the category list or index page’s title.
# (translatable)
# CATEGORY_DESCRIPTIONS = {
#    DEFAULT_LANG: {
#        "blogging": "Meta-blog posts about blogging.",
#        "open source": "My contributions to my many, varied, ever-changing, and eternal libre software projects."
#    },
# }

# Set special titles for category pages. The default is "Posts about CATEGORY".
# (translatable)
# CATEGORY_TITLES = {
#    DEFAULT_LANG: {
#        "blogging": "Meta-posts about blogging",
#        "open source": "Posts about open source software"
#    },
# }

# If you do not want to display a category publicly, you can mark it as hidden.
# The category will not be displayed on the category list page.
# Category pages will still be generated.
HIDDEN_CATEGORIES = []

# A list of dictionaries specifying categories which translate to each other.
# Format: a list of dicts {language: translation, language2: translation2, …}
# See TAG_TRANSLATIONS example above.
# CATEGORY_TRANSLATIONS = []

# If set to True, a category in a language will be treated as a translation
# of the literally same category in all other languages. Enable this if you
# do not translate categories, for example.
CATEGORY_TRANSLATIONS_ADD_DEFAULTS = True

# If no category is specified in a post, the destination path of the post
# can be used in its place. This replaces the sections feature. Using
# category hierarchies is recommended.
# CATEGORY_DESTPATH_AS_DEFAULT = False

# If True, the prefix will be trimmed from the category name, eg. if the
# POSTS destination is "foo/bar", and the path is "foo/bar/baz/quux",
# the category will be "baz/quux" (or "baz" if only the first directory is considered).
# Note that prefixes coming from translations are always ignored.
# CATEGORY_DESTPATH_TRIM_PREFIX = False

# If True, only the first directory of a path will be used.
# CATEGORY_DESTPATH_FIRST_DIRECTORY_ONLY = True

# Map paths to prettier category names. (translatable)
# CATEGORY_DESTPATH_NAMES = {
#    DEFAULT_LANG: {
#        'webdev': 'Web Development',
#        'webdev/django': 'Web Development/Django',
#        'random': 'Odds and Ends',
#    },
# }

# By default, category indexes will appear in CATEGORY_PATH and use
# CATEGORY_PREFIX. If this is enabled, those settings will be ignored (except
# for the index) and instead, they will follow destination paths (eg. category
# 'foo' might appear in 'posts/foo'). If the category does not come from a
# destpath, first entry in POSTS followed by the category name will be used.
# For this setting, category hierarchies are required and cannot be flattened.
# CATEGORY_PAGES_FOLLOW_DESTPATH = False

# If ENABLE_AUTHOR_PAGES is set to True and there is more than one
# author, author pages are generated.
# ENABLE_AUTHOR_PAGES = True

# Path to author pages. Final locations are:
# output / TRANSLATION[lang] / AUTHOR_PATH / index.html (list of authors)
# output / TRANSLATION[lang] / AUTHOR_PATH / author.html (list of posts by an author)
# output / TRANSLATION[lang] / AUTHOR_PATH / author RSS_EXTENSION (RSS feed for an author)
# (translatable)
# AUTHOR_PATH = "authors"

# If AUTHOR_PAGES_ARE_INDEXES is set to True, each author's page will contain
# the posts themselves. If set to False, it will be just a list of links.
# AUTHOR_PAGES_ARE_INDEXES = False

# Set descriptions for author pages to make them more interesting. The
# default is no description. The value is used in the meta description
# and displayed underneath the author list or index page’s title.
# AUTHOR_PAGES_DESCRIPTIONS = {
#    DEFAULT_LANG: {
#        "Juanjo Conti": "Python coder and writer.",
#        "Roberto Alsina": "Nikola father."
#    },
# }


# If you do not want to display an author publicly, you can mark it as hidden.
# The author will not be displayed on the author list page.
# Author pages and links to them will still be generated.
HIDDEN_AUTHORS = ['Guest']

# Allow multiple, comma-separated authors for a post? (Requires theme support, present in built-in themes)
# MULTIPLE_AUTHORS_PER_POST = False

# Final location for the main blog page and sibling paginated pages is
# output / TRANSLATION[lang] / INDEX_PATH / index-*.html
# (translatable)
# INDEX_PATH = ""

# Optional HTML that displayed on “main” blog index.html files.
# May be used for a greeting. (translatable)
FRONT_INDEX_HEADER = {
    DEFAULT_LANG: ''
}

# Create per-month archives instead of per-year
# CREATE_MONTHLY_ARCHIVE = False
# Create one large archive instead of per-year
# CREATE_SINGLE_ARCHIVE = False
# Create year, month, and day archives each with a (long) list of posts
# (overrides both CREATE_MONTHLY_ARCHIVE and CREATE_SINGLE_ARCHIVE)
# CREATE_FULL_ARCHIVES = False
# If monthly archives or full archives are created, adds also one archive per day
# CREATE_DAILY_ARCHIVE = False
# Create previous, up, next navigation links for archives
# CREATE_ARCHIVE_NAVIGATION = False
# Final locations for the archives are:
# output / TRANSLATION[lang] / ARCHIVE_PATH / ARCHIVE_FILENAME
# output / TRANSLATION[lang] / ARCHIVE_PATH / YEAR / index.html
# output / TRANSLATION[lang] / ARCHIVE_PATH / YEAR / MONTH / index.html
# output / TRANSLATION[lang] / ARCHIVE_PATH / YEAR / MONTH / DAY / index.html
# (translatable)
# ARCHIVE_PATH = ""
# ARCHIVE_FILENAME = "archive.html"

# If ARCHIVES_ARE_INDEXES is set to True, each archive page which contains a list
# of posts will contain the posts themselves. If set to False, it will be just a
# list of links.
# ARCHIVES_ARE_INDEXES = False

# URLs to other posts/pages can take 3 forms:
# rel_path: a relative URL to the current page/post (default)
# full_path: a URL with the full path from the root
# absolute: a complete URL (that includes the SITE_URL)
# URL_TYPE = 'rel_path'

# Extension for RSS feed files
# RSS_EXTENSION = ".xml"

# RSS filename base (without extension); used for indexes and galleries.
# (translatable)
# RSS_FILENAME_BASE = "rss"

# Final location for the blog main RSS feed is:
# output / TRANSLATION[lang] / RSS_PATH / RSS_FILENAME_BASE RSS_EXTENSION
# (translatable)
# RSS_PATH = ""

# Final location for the blog main Atom feed is:
# output / TRANSLATION[lang] / ATOM_PATH / ATOM_FILENAME_BASE ATOM_EXTENSION
# (translatable)
# ATOM_PATH = ""

# Atom filename base (without extension); used for indexes.
# (translatable)
ATOM_FILENAME_BASE = "feed"

# Extension for Atom feed files
# ATOM_EXTENSION = ".atom"

# Slug the Tag URL. Easier for users to type, special characters are
# often removed or replaced as well.
# SLUG_TAG_PATH = True

# Slug the Author URL. Easier for users to type, special characters are
# often removed or replaced as well.
# SLUG_AUTHOR_PATH = True

# A list of redirection tuples, [("foo/from.html", "/bar/to.html")].
#
# A HTML file will be created in output/foo/from.html that redirects
# to the "/bar/to.html" URL. notice that the "from" side MUST be a
# relative URL.
#
# If you don't need any of these, just set to []
REDIRECTIONS = []

# Tools/articles that changed URL (category folder, or slug). Emit a redirect from
# each old URL to the new one for the default language and every translation, so
# existing inbound links keep working. (TRANSLATIONS and DEFAULT_LANG are defined above.)
_MOVED_TOOLS = [
    # (old_category, new_category, slug)  — slug unchanged across the move
    ("ethernet-ip", "hardware",           "optical-link-budget-calculator"),
    ("performance", "hardware",           "volt-watt-amp-converter"),
    ("performance", "hardware",           "btu-heatload-calculator"),
    ("ethernet-ip", "services-utilities", "dns-query-tracer-visualizer"),
    ("ethernet-ip", "services-utilities", "ntp-stratum-visualizer"),
    ("performance", "services-utilities", "dhcp-option43"),
    ("performance", "services-utilities", "decimal-to-hex-to-binary"),
    ("performance", "services-utilities", "celsius-to-fahrenheit"),
    ("performance", "services-utilities", "cli-output-parser"),
    # Same-category slug change: (old_cat, new_cat, (old_slug, new_slug))
    ("articles", "articles", ("network-vendor-commmand-compare", "network-vendor-comparison")),
]
for _old_cat, _new_cat, _slug in _MOVED_TOOLS:
    if isinstance(_slug, tuple):
        _old_slug, _new_slug = _slug
    else:
        _old_slug = _new_slug = _slug
    for _lang, _path in TRANSLATIONS.items():
        _prefix = "" if _lang == DEFAULT_LANG else _path.strip("./") + "/"
        REDIRECTIONS.append(
            (f"{_prefix}{_old_cat}/{_old_slug}/index.html",
             f"/{_prefix}{_new_cat}/{_new_slug}/")
        )

# Translated pages that once had a translated slug. They now use the English slug,
# like every other page, so send the old address to the new one.
# File format: {"category/slug": {"language": "old slug"}}
with open(os.path.join(os.path.dirname(os.path.abspath(__file__)),
                       "translated-slug-redirects.json"), encoding="utf-8") as _f:
    _TRANSLATED_SLUGS = json.load(_f)
for _page, _old_slugs in _TRANSLATED_SLUGS.items():
    for _lang, _old_slug in _old_slugs.items():
        _prefix = TRANSLATIONS[_lang].strip("./") + "/"
        REDIRECTIONS.append(
            (f"{_prefix}{_page.split('/')[0]}/{_old_slug}/index.html", f"/{_prefix}{_page}/")
        )

# Presets of commands to execute to deploy. Can be anything, for
# example, you may use rsync:
# "rsync -rav --delete --delete-after output/ joe@my.site:/srv/www/site"
# And then do a backup, or run `nikola ping` from the `ping`
# plugin (`nikola plugin -i ping`).  Or run `nikola check -l`.
# You may also want to use github_deploy (see below).
# You can define multiple presets and specify them as arguments
# to `nikola deploy`.  If no arguments are specified, a preset
# named `default` will be executed.  You can use as many presets
# in a `nikola deploy` command as you like.
# DEPLOY_COMMANDS = {
#     'default': [
#         "rsync -rav --delete --delete-after output/ joe@my.site:/srv/www/site",
#     ]
# }

# github_deploy configuration
# For more details, read the manual:
# https://getnikola.com/handbook.html#deploying-to-github
# You will need to configure the deployment branch on GitHub.
# GITHUB_SOURCE_BRANCH = 'src'
# GITHUB_DEPLOY_BRANCH = 'master'

# The name of the remote where you wish to push to, using github_deploy.
GITHUB_REMOTE_NAME = 'origin'

# Whether or not github_deploy should commit to the source branch automatically
# before deploying.
# GITHUB_COMMIT_SOURCE = True

# Where the output site should be located
# If you don't use an absolute path, it will be considered as relative
# to the location of conf.py
# OUTPUT_FOLDER = 'output'

# where the "cache" of partial generated content should be located
# default: 'cache'
# CACHE_FOLDER = 'cache'

# Filters to apply to the output.
# A directory where the keys are either: a file extensions, or
# a tuple of file extensions.
#
# And the value is a list of commands to be applied in order.
#
# Each command must be either:
#
# A string containing a '%s' which will
# be replaced with a filename. The command *must* produce output
# in place.
#
# Or:
#
# A python callable, which will be called with the filename as
# argument.
#
# By default, only .php files uses filters to inject PHP into
# Nikola’s templates. All other filters must be enabled through FILTERS.
#
# Many filters are shipped with Nikola. A list is available in the manual:
# <https://getnikola.com/handbook.html#post-processing-filters>
#
# from nikola import filters
# FILTERS = {
#    ".html": [filters.typogrify],
#    ".js": [filters.closure_compiler],
#    ".jpg": ["jpegoptim --strip-all -m75 -v %s"],
# }

# Executable for the "yui_compressor" filter (defaults to 'yui-compressor').
# YUI_COMPRESSOR_EXECUTABLE = 'yui-compressor'

# Executable for the "closure_compiler" filter (defaults to 'closure-compiler').
# CLOSURE_COMPILER_EXECUTABLE = 'closure-compiler'

# Executable for the "optipng" filter (defaults to 'optipng').
# OPTIPNG_EXECUTABLE = 'optipng'

# Executable for the "jpegoptim" filter (defaults to 'jpegoptim').
# JPEGOPTIM_EXECUTABLE = 'jpegoptim'

# Executable for the "html_tidy_withconfig", "html_tidy_nowrap",
# "html_tidy_wrap", "html_tidy_wrap_attr" and "html_tidy_mini" filters
# (defaults to 'tidy').
# HTML_TIDY_EXECUTABLE = 'tidy'

# List of XPath expressions which should be used for finding headers
# ({hx} is replaced by headers h1 through h6).
# You must change this if you use a custom theme that does not use
# "e-content entry-content" as a class for post and page contents.
# HEADER_PERMALINKS_XPATH_LIST = ['*//div[@class="e-content entry-content"]//{hx}']
# Include *every* header (not recommended):
# HEADER_PERMALINKS_XPATH_LIST = ['*//{hx}']

# File blacklist for header permalinks. Contains output path
# (eg. 'output/index.html')
# HEADER_PERMALINKS_FILE_BLACKLIST = []

# Expert setting! Create a gzipped copy of each generated file. Cheap server-
# side optimization for very high traffic sites or low memory servers.
# GZIP_FILES = False
# File extensions that will be compressed
# GZIP_EXTENSIONS = ('.txt', '.htm', '.html', '.css', '.js', '.json', '.atom', '.xml')
# Use an external gzip command? None means no.
# Example: GZIP_COMMAND = "pigz -k {filename}"
# GZIP_COMMAND = None
# Make sure the server does not return a "Accept-Ranges: bytes" header for
# files compressed by this option! OR make sure that a ranged request does not
# return partial content of another representation for these resources. Do not
# use this feature if you do not understand what this means.

# #############################################################################
# Image Gallery Options
# #############################################################################

# One or more folders containing galleries. The format is a dictionary of
# {"source": "relative_destination"}, where galleries are looked for in
# "source/" and the results will be located in
# "OUTPUT_PATH/relative_destination/gallery_name"
# Default is:
# GALLERY_FOLDERS = {"galleries": "galleries"}
# More gallery options:
# THUMBNAIL_SIZE = 180
# MAX_IMAGE_SIZE = 1280
# USE_FILENAME_AS_TITLE = True
# EXTRA_IMAGE_EXTENSIONS = []

# Use a thumbnail (defined by ".. previewimage:" in the gallery's index) in
# list of galleries for each gallery
GALLERIES_USE_THUMBNAIL = False

# Image to use as thumbnail for those galleries that don't have one
# None: show a grey square
# '/url/to/file': show the image in that url
GALLERIES_DEFAULT_THUMBNAIL = None

# If set to False, it will sort by filename instead. Defaults to True
# GALLERY_SORT_BY_DATE = True

# If set to True, EXIF data will be copied when an image is thumbnailed or
# resized. (See also EXIF_WHITELIST)
# PRESERVE_EXIF_DATA = False

# If you have enabled PRESERVE_EXIF_DATA, this option lets you choose EXIF
# fields you want to keep in images. (See also PRESERVE_EXIF_DATA)
#
# For a full list of field names, please see here:
# http://www.cipa.jp/std/documents/e/DC-008-2012_E.pdf
#
# This is a dictionary of lists. Each key in the dictionary is the
# name of a IDF, and each list item is a field you want to preserve.
# If you have a IDF with only a '*' item, *EVERY* item in it will be
# preserved. If you don't want to preserve anything in a IDF, remove it
# from the setting. By default, no EXIF information is kept.
# Setting the whitelist to anything other than {} implies
# PRESERVE_EXIF_DATA is set to True
# To preserve ALL EXIF data, set EXIF_WHITELIST to {"*": "*"}

# EXIF_WHITELIST = {}

# Some examples of EXIF_WHITELIST settings:

# Basic image information:
# EXIF_WHITELIST['0th'] = [
#    "Orientation",
#    "XResolution",
#    "YResolution",
# ]

# If you want to keep GPS data in the images:
# EXIF_WHITELIST['GPS'] = ["*"]

# Embedded thumbnail information:
# EXIF_WHITELIST['1st'] = ["*"]

# If set to True, any ICC profile will be copied when an image is thumbnailed or
# resized.
# PRESERVE_ICC_PROFILES = False

# Folders containing images to be used in normal posts or pages.
# IMAGE_FOLDERS is a dictionary of the form {"source": "destination"},
# where "source" is the folder containing the images to be published, and
# "destination" is the folder under OUTPUT_PATH containing the images copied
# to the site. Thumbnail images will be created there as well.

# To reference the images in your posts, include a leading slash in the path.
# For example, if IMAGE_FOLDERS = {'images': 'images'}, write
#
#   .. image:: /images/tesla.jpg
#
# See the Nikola Handbook for details (in the “Embedding Images” and
# “Thumbnails” sections)

# Images will be scaled down according to IMAGE_THUMBNAIL_SIZE and MAX_IMAGE_SIZE
# options, but will have to be referenced manually to be visible on the site
# (the thumbnail has ``.thumbnail`` added before the file extension by default,
# but a different naming template can be configured with IMAGE_THUMBNAIL_FORMAT).
# Panoramas (aspect ratio over 3:1) get 4x larger thumbnails due to scaling issues.

IMAGE_FOLDERS = {'images': 'images'}
# IMAGE_THUMBNAIL_SIZE = 400
# IMAGE_THUMBNAIL_FORMAT = '{name}.thumbnail{ext}'

# #############################################################################
# HTML fragments and diverse things that are used by the templates
# #############################################################################

# Data about post-per-page indexes.
# INDEXES_PAGES defaults to ' old posts, page %d' or ' page %d' (translated),
# depending on the value of INDEXES_PAGES_MAIN.
#
# (translatable) If the following is empty, defaults to BLOG_TITLE:
# INDEXES_TITLE = ""
#
# (translatable) If the following is empty, defaults to ' [old posts,] page %d' (see above):
# INDEXES_PAGES = ""
#
# If the following is True, INDEXES_PAGES is also displayed on the main (the
# newest) index page (index.html):
# INDEXES_PAGES_MAIN = False
#
# If the following is True, index-1.html has the oldest posts, index-2.html the
# second-oldest posts, etc., and index.html has the newest posts. This ensures
# that all posts on index-x.html will forever stay on that page, now matter how
# many new posts are added.
# If False, index-1.html has the second-newest posts, index-2.html the third-newest,
# and index-n.html the oldest posts. When this is active, old posts can be moved
# to other index pages when new posts are added.
# INDEXES_STATIC = True
#
# (translatable) If PRETTY_URLS is set to True, this setting will be used to create
# prettier URLs for index pages, such as page/2/index.html instead of index-2.html.
# Valid values for this settings are:
#   * False,
#   * a list or tuple, specifying the path to be generated,
#   * a dictionary mapping languages to lists or tuples.
# Every list or tuple must consist of strings which are used to combine the path;
# for example:
#     ['page', '{number}', '{index_file}']
# The replacements
#     {number}     --> (logical) page number;
#     {old_number} --> the page number inserted into index-n.html before (zero for
#                      the main page);
#     {index_file} --> value of option INDEX_FILE
# are made.
# Note that in case INDEXES_PAGES_MAIN is set to True, a redirection will be created
# for the full URL with the page number of the main page to the normal (shorter) main
# page URL.
# INDEXES_PRETTY_PAGE_URL = False
#
# If the following is true, a page range navigation will be inserted to indices.
# Please note that this will undo the effect of INDEXES_STATIC, as all index pages
# must be recreated whenever the number of pages changes.
# SHOW_INDEX_PAGE_NAVIGATION = False

# If the following is True, a meta name="generator" tag is added to pages. The
# generator tag is used to specify the software used to generate the page
# (it promotes Nikola).
# META_GENERATOR_TAG = True

# Color scheme to be used for code blocks. If your theme provides
# "assets/css/code.css" this is ignored. Set to None to disable.
# Can be any of:
# algol, algol_nu, autumn, borland, bw, colorful, default, emacs, friendly,
# fruity, igor, lovelace, manni, monokai, murphy, native, paraiso-dark,
# paraiso-light, pastie, perldoc, rrt, tango, trac, vim, vs, xcode
# This list MAY be incomplete since pygments adds styles every now and then.
# Check with list(pygments.styles.get_all_styles()) in an interpreter.
#
# CODE_COLOR_SCHEME = 'default'

# FAVICONS contains (name, file, size) tuples.
# Used to create favicon link like this:
# <link rel="name" href="file" sizes="size"/>
# FAVICONS = (
#     ("icon", "/favicon.ico", "16x16"),
#     ("icon", "/icon_128x128.png", "128x128"),
# )

# Show teasers (instead of full posts) in indexes? Defaults to False.
# INDEX_TEASERS = False

# HTML fragments with the Read more... links.
# The following tags exist and are replaced for you:
# {link}                        A link to the full post page.
# {read_more}                   The string “Read more” in the current language.
# {reading_time}                An estimate of how long it will take to read the post.
# {remaining_reading_time}      An estimate of how long it will take to read the post, sans the teaser.
# {min_remaining_read}          The string “{remaining_reading_time} min remaining to read” in the current language.
# {paragraph_count}             The amount of paragraphs in the post.
# {remaining_paragraph_count}   The amount of paragraphs in the post, sans the teaser.
# {post_title}                  The title of the post.
# {{                            A literal { (U+007B LEFT CURLY BRACKET)
# }}                            A literal } (U+007D RIGHT CURLY BRACKET)

# 'Read more...' for the index page, if INDEX_TEASERS is True (translatable)
INDEX_READ_MORE_LINK = '<p class="more"><a href="{link}">{read_more}…</a></p>'
# 'Read more...' for the feeds, if FEED_TEASERS is True (translatable)
FEED_READ_MORE_LINK = '<p><a href="{link}">{read_more}…</a> ({min_remaining_read})</p>'

# Append a URL query to the FEED_READ_MORE_LINK in Atom and RSS feeds. Advanced
# option used for traffic source tracking.
# Minimum example for use with Piwik: "pk_campaign=feed"
# The following tags exist and are replaced for you:
# {feedRelUri}                  A relative link to the feed.
# {feedFormat}                  The name of the syndication format.
# Example using replacement for use with Google Analytics:
# "utm_source={feedRelUri}&utm_medium=nikola_feed&utm_campaign={feedFormat}_feed"
FEED_LINKS_APPEND_QUERY = False

# A HTML fragment describing the license, for the sidebar.
# (translatable)
LICENSE = ""
# I recommend using the Creative Commons' wizard:
# https://creativecommons.org/choose/
# LICENSE = """
# <a rel="license" href="https://creativecommons.org/licenses/by-nc-sa/4.0/">
# <img alt="Creative Commons License BY-NC-SA"
# style="border-width:0; margin-bottom:12px;"
# src="https://i.creativecommons.org/l/by-nc-sa/4.0/88x31.png"></a>"""

# A small copyright notice for the page footer (in HTML).
# (translatable)
CONTENT_FOOTER = {
    'en': 'Contents &copy; {date} - All contents of this site are provided as is and without warranty, support. All results are best effort.',
    'es': 'Contenido &copy; {date} - Todo el contenido de este sitio se proporciona tal cual y sin garantía ni soporte. Todos los resultados son de mejor esfuerzo.',
    'fr': 'Contenu &copy; {date} - Tout le contenu de ce site est fourni tel quel et sans garantie ni support. Tous les résultats sont au mieux de nos efforts.',
    'de': 'Inhalt &copy; {date} - Alle Inhalte dieser Website werden ohne Gewähr und ohne Support bereitgestellt. Alle Ergebnisse sind nach bestem Bemühen.',
    'it': 'Contenuto &copy; {date} - Tutti i contenuti di questo sito sono forniti così come sono e senza garanzia o supporto. Tutti i risultati sono forniti al meglio delle possibilità.',
    'pt': 'Conteúdo &copy; {date} - Todo o conteúdo deste site é fornecido como está e sem garantia ou suporte. Todos os resultados são de melhor esforço.',
    'nl': 'Inhoud &copy; {date} - Alle inhoud van deze site wordt geleverd zoals deze is en zonder garantie of ondersteuning. Alle resultaten zijn naar beste vermogen.',
    'ru': 'Содержание &copy; {date} - Все содержимое этого сайта предоставляется как есть и без гарантий и поддержки. Все результаты предоставляются по принципу максимальных усилий.',
    'tr': 'İçerik &copy; {date} - Bu sitenin tüm içeriği olduğu gibi ve garanti ve destek olmadan sağlanmaktadır. Tüm sonuçlar en iyi çaba ile verilmektedir.',
    'zh_cn': '内容 &copy; {date} - 本网站的所有内容均按原样提供，不提供保证和支持。所有结果均尽力而为。',
    'ja': 'コンテンツ &copy; {date} - このサイトのすべてのコンテンツは現状のまま提供され、保証やサポートはありません。すべての結果はベストエフォートです。',
    'ko': '콘텐츠 &copy; {date} - 이 사이트의 모든 콘텐츠는 있는 그대로 제공되며 보증 및 지원이 없습니다. 모든 결과는 최선을 다한 것입니다.',
    'hi': 'सामग्री &copy; {date} - इस साइट की सभी सामग्री जैसी है वैसी प्रदान की जाती है और बिना वारंटी, समर्थन के। सभी परिणाम सर्वोत्तम प्रयास हैं।',
    'id': 'Konten &copy; {date} - Semua konten situs ini disediakan apa adanya dan tanpa jaminan, dukungan. Semua hasil adalah upaya terbaik.',
    'ar': 'المحتوى &copy; {date} - يتم توفير جميع محتويات هذا الموقع كما هي وبدون ضمان أو دعم. جميع النتائج هي أفضل جهد.',
    # NEW: 26 additional languages
    'az': 'İçindəkilər &copy; {date} - Bu saytın bütün məlumatları və məlumat olmadan verilir. Bütün nəticələr ən yaxşı effektdir.',
    'bg': 'Съдържание &copy; {date} - Цялото съдържание на този сайт се предоставя както е и без гаранция, поддръжка. Всички резултати са най-добри усилия.',
    'ca': 'Continguts &copy; {date} - Tots els continguts d\'aquest lloc es proveeixen tal com és i sense una garantia, suport. Tots els resultats són el millor esforç.',
    'cs': 'Obsah &copy; {date} - Veškeré obsahy těchto stránek jsou poskytovány tak, jak je a bez záruky, podpora. Všechny výsledky jsou nejlepší úsilí.',
    'da': 'Indhold &copy; {date} - Alt indhold af dette websted leveres som er og uden garanti, support. Alle resultater er bedste indsats.',
    'el': 'Περιεχόμενα &copy; {date} - Όλα τα περιεχόμενα αυτής της ιστοσελίδας παρέχονται όπως είναι και χωρίς εγγύηση, υποστήριξη. Όλα τα αποτελέσματα είναι η καλύτερη προσπάθεια.',
    'eo': 'Enhavo &copy; {date} - Ĉiuj enhavo de tiu ejo estas disponigita kiel estas kaj sen garantio, subteno. Ĉiuj rezultoj estas plej bonaj.',
    'et': 'Sisu &copy; {date} - Kogu selle saidi sisu on antud vastavalt garantiile ja ilma selleta. Kõik tulemused on parim pingutus.',
    'eu': 'Edukiak &copy; {date} - Gune honetako eduki guztiak bermerik gabe, euskarri gisa ematen dira. Emaitza guztiak ahaleginik onena dira.',
    'fa': 'محتوا &copy; {date} - تمام محتویات این سایت به عنوان و بدون گارانتی، پشتیبانی ارائه شده است. همه نتایج بهترین تلاش هستند.',
    'fi': 'Sisältö &copy; {date} - Kaikki tämän sivuston sisältö on saatavilla sellaisenaan ja ilman takuuta, tukea. Kaikki tulokset ovat parhaita.',
    'gl': 'Contidos &copy; {date} - Todos os contidos deste sitio son proporcionados como é e sen garantía, soporte. Todos os resultados son o mellor esforzo.',
    'he': 'תוכן &copy; {date} - כל התוכן של אתר זה מסופק כמו הוא ללא אחריות, תמיכה. כל התוצאות הן המאמץ הטוב ביותר.',
    'hu': 'Tartalom &copy; {date} - Az oldal minden tartalma a rendelkezésre áll, garancia nélkül, támogatás. Minden eredmény a legjobb erőfeszítés.',
    'lt': 'Turinys &copy; {date} - Visas šios svetainės turinys yra pateiktas, kaip ir be garantijos, parama. Visi rezultatai - geriausios pastangos.',
    'nb': 'Innhold &copy; {date} - Alt innhold på dette nettstedet er gitt som er og uten garanti, støtte. Alle resultatene er den beste innsatsen.',
    'pl': 'Zawartość &copy; {date} - Wszystkie treści tej strony są dostarczane jak i bez gwarancji, wsparcie. Wszystkie wyniki są najlepszym wysiłkiem.',
    'sk': 'Obsah &copy; {date} - Všetok obsah tejto stránky je k dispozícii ako je a bez záruky, podpora. Všetky výsledky sú najlepšie úsilie.',
    'sl': 'Vsebina &copy; {date} - Vse vsebine te strani so na voljo kot je in brez garancije, podpora. Vsi rezultati so najboljši.',
    'sq': 'Përmbajtja &copy; {date} - Të gjitha përmbajtjen e këtij siti janë siguruar si është dhe pa garanci, mbështetje. Të gjitha rezultatet janë përpjekjet më të mira.',
    'sv': 'Innehåll &copy; {date} - Allt innehåll på denna webbplats tillhandahålls som är och utan garanti, stöd. Alla resultat är bästa ansträngning.',
    'th': 'เนื้อหา &copy; {date} - เนื้อหาทั้งหมดของเว็บไซต์นี้ถูกจัดทําขึ้นและไม่มีการรับประกัน สนับสนุน ผลทั้งหมดเป็นความพยายามที่ดีที่สุด',
    'uk': 'Контент &copy; {date} - Всі матеріали даного сайту надаються як і без гарантії, підтримки. Всі результати є найкращими зусиллями.',
    'ur': 'مواد &copy; {date} - اس ویب سائٹ کی تمام مواد فراہم کی جاتی ہیں اور بغیر وارنٹی، معاونت کے۔ تمام نتائج بہترین کوشش ہیں۔',
    'vi': 'Nội dung &copy; {date} - Mọi nội dung của trang này đều được cung cấp như và không có sự hỗ trợ bảo đảm. Mọi kết quả đều là nỗ lực tốt nhất.',
    'zh_tw': '內容 &copy; {date} - 本站點的所有內容都按原樣提供，沒有保證，支持。所有結果都是最佳努力。',
}

# Things that will be passed to CONTENT_FOOTER.format().  This is done
# for translatability, as dicts are not formattable.  Nikola will
# intelligently format the setting properly.
# The setting takes a dict. The keys are languages. The values are
# tuples of tuples of positional arguments and dicts of keyword arguments
# to format().  For example, {'en': (('Hello'), {'target': 'World'})}
# results in CONTENT_FOOTER['en'].format('Hello', target='World').
# If you need to use the literal braces '{' and '}' in your footer text, use
# '{{' and '}}' to escape them (str.format is used)
# WARNING: If you do not use multiple languages with CONTENT_FOOTER, this
#          still needs to be a dict of this format.  (it can be empty if you
#          do not need formatting)
# (translatable)
CONTENT_FOOTER_FORMATS = {
    'en': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'es': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'fr': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'de': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'it': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'pt': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'nl': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'ru': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'tr': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'zh_cn': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'ja': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'ko': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'hi': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'id': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'ar': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    # NEW: 26 additional languages
    'az': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'bg': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'ca': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'cs': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'da': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'el': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'eo': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'et': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'eu': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'fa': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'fi': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'gl': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'he': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'hu': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'lt': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'nb': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'pl': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'sk': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'sl': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'sq': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'sv': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'th': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'uk': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'ur': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'vi': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
    'zh_tw': ((), {"email": BLOG_EMAIL, "author": BLOG_AUTHOR, "date": time.gmtime().tm_year, "license": LICENSE}),
}

# A simple copyright tag for inclusion in RSS feeds that works just
# like CONTENT_FOOTER and CONTENT_FOOTER_FORMATS
RSS_COPYRIGHT = 'Contents © {date} <a href="mailto:{email}">{author}</a> {license}'
RSS_COPYRIGHT_PLAIN = 'Contents © {date} {author} {license}'
RSS_COPYRIGHT_FORMATS = CONTENT_FOOTER_FORMATS

# To use comments, you can choose between different third party comment
# systems.  The following comment systems are supported by Nikola:
#   disqus, discourse, facebook, intensedebate, isso, muut, commento,
#   utterances
# You can leave this option blank to disable comments.
COMMENT_SYSTEM = "disqus"
# And you also need to add your COMMENT_SYSTEM_ID which
# depends on what comment system you use. The default is
# "nikolademo" which is a test account for Disqus. More information
# is in the manual.
COMMENT_SYSTEM_ID = "nikolademo"

# Create index.html for page folders?
# WARNING: if a page would conflict with the index file (usually
#          caused by setting slug to `index`), the PAGE_INDEX
#          will not be generated for that directory.
# PAGE_INDEX = False
# Enable comments on pages (i.e. not posts)?
# COMMENTS_IN_PAGES = False
# Enable comments on picture gallery pages?
# COMMENTS_IN_GALLERIES = False

# What file should be used for directory indexes?
# Defaults to index.html
# Common other alternatives: default.html for IIS, index.php
# INDEX_FILE = "index.html"

# If a link ends in /index.html,  drop the index.html part.
# http://mysite/foo/bar/index.html => http://mysite/foo/bar/
# (Uses the INDEX_FILE setting, so if that is, say, default.html,
# it will instead /foo/default.html => /foo)
STRIP_INDEXES = True

# List of files relative to the server root (!) that will be asked to be excluded
# from indexing and other robotic spidering. * is supported. Will only be effective
# if SITE_URL points to server root. The list is used to exclude resources from
# /robots.txt and /sitemap.xml, and to inform search engines about /sitemapindex.xml.
# ROBOTS_EXCLUSIONS = ["/archive.html", "/category/*.html"]

# Instead of putting files in <slug>.html, put them in <slug>/index.html.
# No web server configuration is required. Also enables STRIP_INDEXES.
# This can be disabled on a per-page/post basis by adding
#    .. pretty_url: False
# to the metadata.
PRETTY_URLS = True

# If True, publish future dated posts right away instead of scheduling them.
# Defaults to False.
# FUTURE_IS_NOW = False

# If True, future dated posts are allowed in deployed output
# Only the individual posts are published/deployed; not in indexes/sitemap
# Generally, you want FUTURE_IS_NOW and DEPLOY_FUTURE to be the same value.
# DEPLOY_FUTURE = False
# If False, draft posts will not be deployed
# DEPLOY_DRAFTS = True

# Allows scheduling of posts using the rule specified here (new_post -s)
# Specify an iCal Recurrence Rule: https://www.kanzaki.com/docs/ical/rrule.html
# SCHEDULE_RULE = ''
# If True, use the scheduling rule to all posts (not pages!) by default
# SCHEDULE_ALL = False

# Do you want to add a Mathjax config file?
# MATHJAX_CONFIG = ""

# If you want support for the $.$ syntax (which may conflict with running
# text!), just use this config:
# MATHJAX_CONFIG = """
# <script type="text/x-mathjax-config">
# MathJax.Hub.Config({
#     tex2jax: {
#         inlineMath: [ ['$','$'], ["\\\(","\\\)"] ],
#         displayMath: [ ['$$','$$'], ["\\\[","\\\]"] ],
#         processEscapes: true
#     },
#     displayAlign: 'center', // Change this to 'left' if you want left-aligned equations.
#     "HTML-CSS": {
#         styles: {'.MathJax_Display': {"margin": 0}}
#     }
# });
# </script>
# """

# Want to use KaTeX instead of MathJax? While KaTeX may not support every
# feature yet, it's faster and the output looks better.
# USE_KATEX = False

# KaTeX auto-render settings. If you want support for the $.$ syntax (which may
# conflict with running text!), just use this config:
# KATEX_AUTO_RENDER = """
# delimiters: [
#     {left: "$$", right: "$$", display: true},
#     {left: "\\\\[", right: "\\\\]", display: true},
#     {left: "\\\\begin{equation*}", right: "\\\\end{equation*}", display: true},
#     {left: "$", right: "$", display: false},
#     {left: "\\\\(", right: "\\\\)", display: false}
# ]
# """

# Do you want to customize the nbconversion of your IPython notebook?
# IPYNB_CONFIG = {}
# With the following example configuration you can use a custom jinja template
# called `toggle.tpl` which has to be located in your site/blog main folder:
# IPYNB_CONFIG = {'Exporter': {'template_file': 'toggle'}}

# What Markdown extensions to enable?
# You will also get gist, nikola and podcast because those are
# done in the code, hope you don't mind ;-)
# Note: most Nikola-specific extensions are done via the Nikola plugin system,
#       with the MarkdownExtension class and should not be added here.
# Defaults are markdown.extensions.(fenced_code|codehilite|extra)
# markdown.extensions.meta is required for Markdown metadata.
MARKDOWN_EXTENSIONS = ['markdown.extensions.fenced_code', 'markdown.extensions.codehilite', 'markdown.extensions.extra']

# Options to be passed to markdown extensions (See https://python-markdown.github.io/reference/)
# Default is {DEFAULT_LANG: {}} (no config at all)
# (translatable)
# MARKDOWN_EXTENSION_CONFIGS = {DEFAULT_LANG: {}}

# PlantUML configuration for diagram rendering
# CI sets PLANTUML_JAR; local builds fall back to the original path.
PLANTUML_EXEC = ['java', '-jar', os.environ.get('PLANTUML_JAR', os.path.expanduser('~/tools/plantuml.jar'))]

# Extra options to pass to the pandoc command, empty by default.
# It can be a list of strings or a dict (keys are file extensions).
# Example for a list of strings (used for all extensions):
# PANDOC_OPTIONS = ['-F', 'pandoc-citeproc', '--bibliography=/Users/foo/references.bib']
# Example for a dict, where the keys are the extensions in COMPILERS['pandoc']:
# COMPILERS['pandoc'] = ['.rst', '.md', '.txt']
# PANDOC_OPTIONS = {
#     '.rst': ['-t', 'rst'],
#     '.md': ['-t', 'markdown'],
#     '.txt': ['-t', 'markdown-raw_html'],
# }
# Pandoc does not demote headers by default.  To enable this, you can use, for example
# ['--base-header-level=2']
# PANDOC_OPTIONS = []

# Social buttons. This is sample code for AddThis (which was the default for a
# long time). Insert anything you want here, or even make it empty (which is
# the default right now)
# (translatable)
# SOCIAL_BUTTONS_CODE = """
# <!-- Social buttons -->
# <div id="addthisbox" class="addthis_toolbox addthis_peekaboo_style addthis_default_style addthis_label_style addthis_32x32_style">
# <a class="addthis_button_more">Share</a>
# <ul><li><a class="addthis_button_facebook"></a>
# <li><a class="addthis_button_google_plusone_share"></a>
# <li><a class="addthis_button_linkedin"></a>
# <li><a class="addthis_button_twitter"></a>
# </ul>
# </div>
# <script src="https://s7.addthis.com/js/300/addthis_widget.js#pubid=ra-4f7088a56bb93798"></script>
# <!-- End of social buttons -->
# """

# Show link to source for the posts?
# SHOW_SOURCELINK = True
# Copy the source files for your pages?
# Setting it to False implies SHOW_SOURCELINK = False
# COPY_SOURCES = True

# Modify the number of Post per Index Page
# Defaults to 10
# INDEX_DISPLAY_POST_COUNT = 10

# By default, Nikola generates RSS files for the website and for tags, and
# links to it.  Set this to False to disable everything RSS-related.
# GENERATE_RSS = True

# By default, Nikola does not generates Atom files for indexes and links to
# them. Generate Atom for tags by setting TAG_PAGES_ARE_INDEXES to True.
# Atom feeds are built based on INDEX_DISPLAY_POST_COUNT and not FEED_LENGTH
# Switch between plain-text summaries and full HTML content using the
# FEED_TEASER option. FEED_LINKS_APPEND_QUERY is also respected. Atom feeds
# are generated even for old indexes and have pagination link relations
# between each other. Old Atom feeds with no changes are marked as archived.
# GENERATE_ATOM = False

# Only include teasers in Atom and RSS feeds. Disabling include the full
# content. Defaults to True.
# FEED_TEASERS = True

# Strip HTML from Atom and RSS feed summaries and content. Defaults to False.
# FEED_PLAIN = False

# Number of posts in Atom and RSS feeds.
# FEED_LENGTH = 10

# RSS_LINK is a HTML fragment to link the RSS or Atom feeds. If set to None,
# the base.tmpl will use the feed Nikola generates. However, you may want to
# change it for a FeedBurner feed or something else.
# RSS_LINK = None

# A search form to search this site, for the sidebar. You can use a Google
# custom search (https://www.google.com/cse/)
# Or a DuckDuckGo search: https://duckduckgo.com/search_box.html
# Default is no search form.
# (translatable)
# SEARCH_FORM = ""
#
# This search form works for any site and looks good in the "site" theme where
# it appears on the navigation bar:
#
# SEARCH_FORM = """
# <!-- DuckDuckGo custom search -->
# <form method="get" id="search" action="https://duckduckgo.com/"
#  class="navbar-form pull-left">
# <input type="hidden" name="sites" value="%s">
# <input type="hidden" name="k8" value="#444444">
# <input type="hidden" name="k9" value="#D51920">
# <input type="hidden" name="kt" value="h">
# <input type="text" name="q" maxlength="255"
#  placeholder="Search&hellip;" class="span2" style="margin-top: 4px;">
# <input type="submit" value="DuckDuckGo Search" style="visibility: hidden;">
# </form>
# <!-- End of custom search -->
# """ % SITE_URL
#
# If you prefer a Google search form, here's an example that should just work:
# SEARCH_FORM = """
# <!-- Google custom search -->
# <form method="get" action="https://www.google.com/search" class="navbar-form navbar-right" role="search">
# <div class="form-group">
# <input type="text" name="q" class="form-control" placeholder="Search">
# </div>
# <button type="submit" class="btn btn-primary">
# 	<span class="glyphicon glyphicon-search"></span>
# </button>
# <input type="hidden" name="sitesearch" value="%s">
# </form>
# <!-- End of custom search -->
# """ % SITE_URL

# Use content distribution networks for jQuery, twitter-bootstrap css and js,
# and html5shiv (for older versions of Internet Explorer)
# If this is True, jQuery and html5shiv are served from the Google CDN and
# Bootstrap is served from BootstrapCDN (provided by MaxCDN)
# Set this to False if you want to host your site without requiring access to
# external resources.
# USE_CDN = False

# Check for USE_CDN compatibility.
# If you are using custom themes, have configured the CSS properly and are
# receiving warnings about incompatibility but believe they are incorrect, you
# can set this to False.
# USE_CDN_WARNING = True

# Extra things you want in the pages HEAD tag. This will be added right
# before </head>
# (translatable)
EXTRA_HEAD_DATA = """
<!-- Google AdSense -->
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5672027502338700"
     crossorigin="anonymous"></script>
"""

# Google Analytics or whatever else you use. Added to the bottom of <body>
# in the default template (base.tmpl).
# (translatable)
BODY_END = """
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-1T54MBN7EP"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  // In the EEA, UK and Switzerland, no Analytics cookies until the visitor agrees in
  // the AdSense consent message. The privacy policy page promises this.
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    region: ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU',
             'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES',
             'SE', 'IS', 'LI', 'NO', 'GB', 'CH'],
    wait_for_update: 500
  });

  // The tools keep their inputs in the page address (?ip=10.0.0.1), so report
  // addresses without them. Campaign tags (utm_*, gclid) stay.
  function cleanAddress(address) {
    var url = new URL(address);
    Array.from(url.searchParams.keys()).forEach(function (key) {
      if (!/^(utm_.*|gclid)$/.test(key)) url.searchParams.delete(key);
    });
    url.hash = '';
    return url.href;
  }
  gtag('config', 'G-1T54MBN7EP', {
    page_location: cleanAddress(location.href),
    page_referrer: document.referrer ? cleanAddress(document.referrer) : ''
  });
</script>
"""

# The possibility to extract metadata from the filename by using a
# regular expression.
# To make it work you need to name parts of your regular expression.
# The following names will be used to extract metadata:
# - title
# - slug
# - date
# - tags
# - link
# - description
#
# An example re is the following:
# '.*\/(?P<date>\d{4}-\d{2}-\d{2})-(?P<slug>.*)-(?P<title>.*)\.rst'
# (Note the '.*\/' in the beginning -- matches source paths relative to conf.py)
# FILE_METADATA_REGEXP = None

# Should titles fetched from file metadata be unslugified (made prettier?)
# FILE_METADATA_UNSLUGIFY_TITLES = True

# If enabled, extract metadata from docinfo fields in reST documents.
# If your text files start with a level 1 heading, it will be treated as the
# document title and will be removed from the text.
# USE_REST_DOCINFO_METADATA = False

# If enabled, hide docinfo fields in reST document output
# HIDE_REST_DOCINFO = False

# Map metadata from other formats to Nikola names.
# Supported formats: yaml, toml, rest_docinfo, markdown_metadata
# METADATA_MAPPING = {}
#
# Example for Pelican compatibility:
# METADATA_MAPPING = {
#     "rest_docinfo": {"summary": "description", "modified": "updated"},
#     "markdown_metadata": {"summary": "description", "modified": "updated"}
# }
# Other examples: https://getnikola.com/handbook.html#mapping-metadata-from-other-formats

# Map metadata between types/values. (Runs after METADATA_MAPPING.)
# Supported formats: nikola, yaml, toml, rest_docinfo, markdown_metadata
# The value on the right should be a dict of callables.
# METADATA_VALUE_MAPPING = {}
# Examples:
# METADATA_VALUE_MAPPING = {
#     "yaml": {"keywords": lambda value: ', '.join(value)},  # yaml: 'keywords' list -> str
#     "nikola": {
#         "widgets": lambda value: value.split(', '),  # nikola: 'widgets' comma-separated string -> list
#         "tags": str.lower  # nikola: force lowercase 'tags' (input would be string)
#      }
# }

# Add any post types here that you want to be displayed without a title.
# If your theme supports it, the titles will not be shown.
# TYPES_TO_HIDE_TITLE = []

# Additional metadata that is added to a post when creating a new_post
ADDITIONAL_METADATA = {
"""
<meta name="google-adsense-account" content="ca-pub-5672027502338700">
"""
}

# Nikola supports Twitter Card summaries, but they are disabled by default.
# They make it possible for you to attach media to Tweets that link
# to your content.
#
# Uncomment and modify to following lines to match your accounts.
# Images displayed come from the `previewimage` meta tag.
# You can specify the card type by using the `card` parameter in TWITTER_CARD.
# TWITTER_CARD = {
#     # 'use_twitter_cards': True,  # enable Twitter Cards
#     # 'card': 'summary',          # Card type, you can also use 'summary_large_image',
#                                   # see https://dev.twitter.com/cards/types
#     # 'site': '@website',         # twitter nick for the website
#     # 'creator': '@username',     # Username for the content creator / author.
# }

# Bundle JS and CSS into single files to make site loading faster in a HTTP/1.1
# environment but is not recommended for HTTP/2.0 when caching is used.
# Defaults to True.
# USE_BUNDLES = True

# Plugins you don't want to use. Be careful :-)
# DISABLED_PLUGINS = ["render_galleries"]

# Special settings to disable only parts of the indexes plugin.
# Use with care.
# DISABLE_INDEXES = False
# DISABLE_MAIN_ATOM_FEED = False
# DISABLE_MAIN_RSS_FEED = False

# Add the absolute paths to directories containing plugins to use them.
# For example, the `plugins` directory of your clone of the Nikola plugins
# repository.
EXTRA_PLUGINS_DIRS = ['plugins']

# Add the absolute paths to directories containing themes to use them.
# For example, the `v7` directory of your clone of the Nikola themes
# repository.
# EXTRA_THEMES_DIRS = []

# List of regular expressions, links matching them will always be considered
# valid by "nikola check -l"
# LINK_CHECK_WHITELIST = []

# If set to True, enable optional hyphenation in your posts (requires pyphen)
# Enabling hyphenation has been shown to break math support in some cases,
# use with caution.
# HYPHENATE = False

# The <hN> tags in HTML generated by certain compilers (reST/Markdown)
# will be demoted by that much (1 → h1 will become h2 and so on)
# This was a hidden feature of the Markdown and reST compilers in the
# past.  Useful especially if your post titles are in <h1> tags too, for
# example.
# (defaults to 1.)
# DEMOTE_HEADERS = 1

# If you don’t like slugified file names ([a-z0-9] and a literal dash),
# and would prefer to use all the characters your file system allows.
# USE WITH CARE!  This is also not guaranteed to be perfect, and may
# sometimes crash Nikola, your web server, or eat your cat.
# USE_SLUGIFY = True

# If set to True, the tags 'draft', 'mathjax' and 'private' have special
# meaning. If set to False, these tags are handled like regular tags.
USE_TAG_METADATA = False

# If set to True, a warning is issued if one of the 'draft', 'mathjax'
# and 'private' tags are found in a post. Useful for checking that
# migration was successful.
WARN_ABOUT_TAG_METADATA = False

# Templates will use those filters, along with the defaults.
# Consult your engine's documentation on filters if you need help defining
# those.
# TEMPLATE_FILTERS = {}

# If you want to, you can augment or change Nikola's configuration
# of the underlying template engine used
# in any way you please, by defining this function:
# def TEMPLATE_ENGINE_FACTORY(**args):
#    pass
# This should return either a jinja2.Environment or a mako.lookup.TemplateLookup
# object that have been configured with the args received plus any additional configuration wanted.
#
# E.g., to configure Jinja2 to bark on non-existing values instead of silently omitting:
# def TEMPLATE_ENGINE_FACTORY(**args) -> jinja2.Environment:
#     augmented_args = dict(args)
#     augmented_args['undefined'] = jinja2.DebugUndefined
#     return jinja2.Environment(**augmented_args)

# Put in global_context things you want available on all your templates.
# It can be anything, data, functions, modules, etc.
import datetime as _datetime
GLOBAL_CONTEXT = {}
GLOBAL_CONTEXT['site_title'] = "Baud 9600"
GLOBAL_CONTEXT['current_year'] = _datetime.datetime.now().year
# AdSense — publisher ID matches nikola-baud9600/ads.txt.
# Slot IDs default to empty; user must replace with real 300x250 / 300x600
# slot IDs from the AdSense dashboard for proper revenue tracking.
import os as _os
GLOBAL_CONTEXT['adsense_client'] = _os.environ.get('BAUD_ADSENSE_CLIENT', 'ca-pub-5672027502338700')
GLOBAL_CONTEXT['adsense_slot_300x250'] = _os.environ.get('BAUD_ADSENSE_SLOT_300X250', '')
GLOBAL_CONTEXT['adsense_slot_300x600'] = _os.environ.get('BAUD_ADSENSE_SLOT_300X600', '')
GLOBAL_CONTEXT['sidebar_nav'] = [
    {
        "url": "/ethernet-ip/",
        "label": "Ethernet & IP Tools",
        "subs": [
            {
                "name": "IP Addressing",
                "tools": [
                    {"slug": "network-calc",         "label": "IPv4 Subnet Calc"},
                    {"slug": "ipv6-calc",            "label": "IPv6 Subnet Calc"},
                    {"slug": "subnet-planning-tool", "label": "Subnet Planning Tool"},
                    {"slug": "mac-oui-lookup",       "label": "MAC OUI Lookup"},
                ],
            },
            {
                "name": "Ethernet & Fiber",
                "tools": [
                    {"slug": "poe-budgeter",                   "label": "PoE Budgeter"},
                    {"slug": "lacp-hash-distribution",         "label": "LACP Hash Distribution"},
                    {"slug": "mtu-fragmentation-analyzer",     "label": "MTU Fragmentation Analyzer"},
                ],
            },
            {
                "name": "Switching & VLANs",
                "tools": [
                    {"slug": "vlan-trunking-analyzer",    "label": "VLAN Trunking Analyzer"},
                    {"slug": "stp-convergence-simulator", "label": "STP/RSTP Convergence Simulator"},
                    {"slug": "spanning-tree-visualizer",  "label": "Spanning Tree Visualizer"},
                    {"slug": "ecmp-flow-hash-calculator", "label": "ECMP Flow Hash Calculator"},
                ],
            },
            {
                "name": "Routing Protocols",
                "tools": [
                    {"slug": "bgp-planning",               "label": "BGP Network Planner"},
                    {"slug": "bgp-whois-lookup",           "label": "BGP WHOIS"},
                    {"slug": "bgp-decision-debugger",      "label": "BGP Decision Debugger"},
                    {"slug": "bgp-route-viewer",           "label": "BGP Route Viewer"},
                    {"slug": "ospf-lsa-analyzer",          "label": "OSPF LSA Analyzer"},
                    {"slug": "ospf-spf-walkthrough",       "label": "OSPF SPF Walkthrough"},
                    {"slug": "mpls-label-stack-visualizer","label": "MPLS Label Stack Visualizer"},
                    {"slug": "bfd-ip-sla-calculator",      "label": "BFD & IP SLA Calculator"},
                ],
            },
            {
                "name": "QoS & Packet Inspection",
                "tools": [
                    {"slug": "qos-dscp-calculator",        "label": "QOS DSCP Calculator"},
                    {"slug": "packet-visualizer",          "label": "Packet Visualizer"},
                    {"slug": "tcpdump-visualizer",         "label": "TCPDump Visualizer"},
                    {"slug": "traceroute-visualizer",      "label": "Traceroute Visualizer"},
                    {"slug": "tcp-state-machine",          "label": "TCP State Machine Diagram"},
                    {"slug": "nat-pat-visualizer",         "label": "NAT/PAT Table Visualizer"},
                ],
            },
        ],
    },
    {
        "url": "/performance/",
        "label": "Performance Tools",
        "subs": [
            {
                "name": "Throughput & Latency",
                "tools": [
                    {"slug": "tcp-throughput-calculator",          "label": "TCP Throughput Calc"},
                    {"slug": "tcp-optimal-window-size-calculator", "label": "TCP Optimal Window Calc"},
                    {"slug": "maximum-ethernet-tcp-throughput",    "label": "Maximum Ethernet TCP Throughput"},
                    {"slug": "file-transfer-speed-calculator",     "label": "File Transfer Speed"},
                    {"slug": "http2-http3-latency-modeler",        "label": "HTTP/2 vs HTTP/3 Modeler"},
                ],
            },
            {
                "name": "TCP Tuning",
                "tools": [
                    {"slug": "buffer-bloat-bdp-tool",             "label": "Buffer Bloat & BDP Tool"},
                    {"slug": "linux-tcp-sysctl-reference",        "label": "Linux TCP Sysctl Reference"},
                    {"slug": "nic-ring-buffer-calculator",        "label": "NIC Ring Buffer Calculator"},
                    {"slug": "tcp-congestion-control-comparison", "label": "TCP Congestion Control Comparison"},
                ],
            },
            {
                "name": "Load Distribution",
                "tools": [
                    {"slug": "load-balancer-pool-distribution-analyzer", "label": "Load Balancer Pool Analyzer"},
                ],
            },
        ],
    },
    {
        "url": "/services-utilities/",
        "label": "Services & Utilities",
        "subs": [
            {
                "name": "Network Services",
                "tools": [
                    {"slug": "dns-query-tracer-visualizer", "label": "DNS Query Tracer"},
                    {"slug": "ntp-stratum-visualizer",      "label": "NTP Stratum Visualizer"},
                    {"slug": "dhcp-option43",               "label": "DHCP Option 43"},
                ],
            },
            {
                "name": "Converters & Utilities",
                "tools": [
                    {"slug": "decimal-to-hex-to-binary", "label": "Decimal to Hex to Binary"},
                    {"slug": "celsius-to-fahrenheit",    "label": "Celsius to Fahrenheit"},
                    {"slug": "cli-output-parser",        "label": "CLI Output Analyzer"},
                ],
            },
        ],
    },
    {
        "url": "/wireless/",
        "label": "Wireless Tools",
        "subs": [
            {
                "name": "RF Survey & Modeling",
                "tools": [
                    {"slug": "predictive-rf-modeling-tool", "label": "Predictive RF Modeling Tool"},
                    {"slug": "wifi-survey-tool",            "label": "Active WiFi Survey Tool"},
                    {"slug": "mobile-wifi-survey-tool",     "label": "Mobile WiFi Survey Tool"},
                    {"slug": "rf-ap-deployment-estimator",  "label": "AP Deployment Estimator"},
                ],
            },
            {
                "name": "Path Loss & RF Math",
                "tools": [
                    {"slug": "rf-rss-path-loss-estimator",     "label": "RF RSS Path Loss"},
                    {"slug": "rf-freespacepathloss",           "label": "Free Space Path Loss"},
                    {"slug": "rf-friis-transmission-equation", "label": "Friis Transmission Equation"},
                    {"slug": "rf-fresnel-zone",                "label": "Fresnel Zone"},
                    {"slug": "rf-milliwatt-to-dbm",            "label": "Milliwatt to dBm"},
                    {"slug": "rf-signaltonoiseratio",          "label": "Signal to Noise Ratio"},
                ],
            },
            {
                "name": "Modulation",
                "tools": [
                    {"slug": "modulation-visualizer", "label": "Modulation Visualizer"},
                ],
            },
        ],
    },
    {
        "url": "/hardware/",
        "label": "Hardware Planning",
        "subs": [
            {
                "name": "Topology & BOM",
                "tools": [
                    {"slug": "dynamic-network-mapping", "label": "Dynamic Network Diagrams"},
                    {"slug": "bom-assistant",           "label": "BOM Assistant"},
                ],
            },
            {
                "name": "Power & Optical",
                "tools": [
                    {"slug": "volt-watt-amp-converter",        "label": "Volt to Watt to Amp"},
                    {"slug": "btu-heatload-calculator",        "label": "BTU Heatload Calculator"},
                    {"slug": "optical-link-budget-calculator", "label": "Optical Link Budget Calculator"},
                ],
            },
        ],
    },
    {
        "url": "/security/",
        "label": "Security Tools",
        "subs": [
            {
                "name": "Policy & Audit",
                "tools": [
                    {"slug": "firewall-policy-analyzer",     "label": "Firewall Policy Analyzer"},
                    {"slug": "acl-conflict-detector",        "label": "ACL Conflict Detector"},
                    {"slug": "rpki-roa-validator",           "label": "RPKI ROA Validator"},
                    {"slug": "cisco-type7-password-decoder", "label": "Cisco Type 7 Password Decoder"},
                ],
            },
        ],
    },
    {
        "url": "/sys-admin/",
        "label": "Sys Admin",
        "subs": [
            {
                "name": "Logging & Scheduling",
                "tools": [
                    {"slug": "syslog-priority-calculator", "label": "Syslog Priority Calculator"},
                    {"slug": "cron-expression-builder",    "label": "Cron Expression Builder"},
                ],
            },
            {
                "name": "Linux & TLS",
                "tools": [
                    {"slug": "linux-namespace-visualizer", "label": "Network Namespace Visualizer"},
                    {"slug": "ssl-certificate-decoder",    "label": "SSL/TLS Certificate Decoder"},
                ],
            },
        ],
    },
    {
        "url": "/articles/",
        "label": "Articles",
        "subs": [
            {
                "name": "Networking Fundamentals",
                "tools": [
                    {"slug": "network-troubleshooting-methodology", "label": "Network Troubleshooting Methodology"},
                    {"slug": "network-acronyms",                    "label": "Network Acronyms"},
                    {"slug": "network-vendor-comparison",           "label": "Network Vendor CLI Comparison"},
                    {"slug": "linux-commands",                      "label": "Linux Commands"},
                    {"slug": "system-buffer-tuning",                "label": "System Buffer Tuning"},
                    {"slug": "whats-my-ip",                         "label": "What's My IP"},
                ],
            },
            {
                "name": "Physical Layer",
                "tools": [
                    {"slug": "copper-cable-terminations", "label": "Copper Cable Terminations"},
                    {"slug": "fiber-optics-sfp-guide",    "label": "Fiber Optic and SFP Guide"},
                    {"slug": "power-outlets-and-plugs",   "label": "Power Outlets and Plugs"},
                ],
            },
            {
                "name": "Advanced Topics",
                "tools": [
                    {"slug": "ebpf-xdp-networking",              "label": "eBPF & XDP Networking Primer"},
                    {"slug": "evpn-vxlan-architecture",          "label": "EVPN/VXLAN Architecture Deep Dive"},
                    {"slug": "ipv6-transition-mechanisms",       "label": "IPv6 Transition Mechanisms"},
                    {"slug": "segment-routing-primer",           "label": "Segment Routing Primer (SR-MPLS + SRv6)"},
                    {"slug": "rpki-bgp-route-origin-validation", "label": "RPKI & BGP Route Origin Validation"},
                ],
            },
            {
                "name": "IETF RFC Summaries",
                "tools": [
                    {"slug": "ietf-summaries",             "label": "IETF RFC Summaries (index)"},
                    {"slug": "rfc791-internet-protocol",   "label": "RFC 791 — Internet Protocol"},
                    {"slug": "rfc1918-ip4-privateaddress", "label": "RFC 1918 — IPv4 Private Address"},
                ],
            },
        ],
    },
]
# Compute counts at import time (templates expect `count` on each cat)
for _cat in GLOBAL_CONTEXT['sidebar_nav']:
    _cat['count'] = sum(len(_sub['tools']) for _sub in _cat['subs'])

# Validation: every slug in sidebar_nav must correspond to a source file whose
# `.. slug:` metadata matches (the slug is what Nikola uses for the URL, which
# may differ from the source filename — e.g. file is `subnet_planning_tool.html`
# but its slug metadata is `subnet-planning-tool`).
import os as _os
import re as _re
_validation_errors = []
_pages_root = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), 'pages')
_slug_pat = _re.compile(r"^\.\.\s*slug:\s*(\S+)\s*$", _re.MULTILINE)
# Build {meta_slug: source_path} index by walking pages/ once
_slug_index = {}
for _dirpath, _dirnames, _filenames in _os.walk(_pages_root):
    for _name in _filenames:
        if not _name.endswith(('.html', '.md', '.rst')):
            continue
        # Skip translation siblings — they have an extra dot (e.g. foo.ar.html)
        _stem = _name.rsplit('.', 1)[0]
        if '.' in _stem:
            continue
        _path = _os.path.join(_dirpath, _name)
        try:
            with open(_path, 'r', encoding='utf-8') as _fh:
                _head = _fh.read(2000)
        except OSError:
            continue
        _m = _slug_pat.search(_head)
        if _m:
            _slug_index[_m.group(1)] = _path
for _cat in GLOBAL_CONTEXT['sidebar_nav']:
    for _sub in _cat['subs']:
        for _tool in _sub['tools']:
            _slug = _tool['slug']
            if _slug not in _slug_index:
                _validation_errors.append(
                    f"sidebar_nav references slug {_slug!r} (in category {_cat['label']!r}) "
                    f"but no source file with `.. slug: {_slug}` was found under pages/"
                )
if _validation_errors:
    raise RuntimeError(
        "sidebar_nav validation failed:\n  - "
        + "\n  - ".join(_validation_errors)
    )

# Add functions here and they will be called with template
# GLOBAL_CONTEXT as parameter when the template is about to be
# rendered
GLOBAL_CONTEXT_FILLER = []


# Links between the language versions of a page. The theme uses these for the
# hreflang tags, the language menu, the translation bar and the site navigation.
# hreflang and <html lang> need web language tags, which differ from our codes here:
_WEB_LANGUAGE_TAGS = {"zh_cn": "zh-Hans", "zh_tw": "zh-Hant"}


def _language_prefix(lang):
    """Return the URL prefix of a language: "" for English, "/es" for Spanish."""
    segment = TRANSLATIONS[lang].strip("./")
    return "/" + segment if segment else ""


def _add_language_links(context, template_name):
    """Tell the template where this page is in every language."""
    lang = context["lang"]
    post = context.get("post")
    prefix = _language_prefix(lang)
    context["lang_prefix"] = prefix
    context["html_lang"] = _WEB_LANGUAGE_TAGS.get(lang, lang)
    context["language_links"] = []
    permalink = context.get("permalink")
    if not permalink or (post and not post.is_translation_available(lang)):
        return  # no page to link, or an English page standing in for a missing translation
    for code in TRANSLATIONS:
        if post:
            if not post.is_translation_available(code):
                continue
            url = post.permalink(code)
        else:  # home and category pages exist in every language at the same path
            url = _language_prefix(code) + permalink[len(prefix):]
        context["language_links"].append({
            "code": code,
            "hreflang": _WEB_LANGUAGE_TAGS.get(code, code),
            "url": url,
            "default": code == DEFAULT_LANG,
        })


GLOBAL_CONTEXT_FILLER.append(_add_language_links)


def _fix_sitemap_languages(path):
    """Nikola writes our own language codes in the sitemap; use web tags there too."""
    with open(path, encoding="utf-8") as f:
        xml = f.read()
    for code, tag in _WEB_LANGUAGE_TAGS.items():
        xml = xml.replace(f'hreflang="{code}"', f'hreflang="{tag}"')
    with open(path, "w", encoding="utf-8") as f:
        f.write(xml)


FILTERS = {".xml": [_fix_sitemap_languages]}

# ============================================================
# Custom Configuration for Baud9600
# ============================================================

# Disable blog features (we're creating a site, not a blog)
INDEX_PATH = ""
CREATE_MONTHLY_ARCHIVE = False
CREATE_SINGLE_ARCHIVE = False
CREATE_FULL_ARCHIVES = False
CREATE_ARCHIVE_NAVIGATION = False

# Disable RSS/Atom feeds (not a blog)
GENERATE_RSS = False
GENERATE_ATOM = False

# Disable tag/category pages
CATEGORY_PAGES_FOLLOW_DESTPATH = False
TAG_PAGES_FOLLOW_DESTPATH = False

# Show only one page (no pagination for blog-style listings)
INDEX_DISPLAY_POST_COUNT = 10

# Don't create archives, tags, categories
GENERATE_TAGS = False
GENERATE_CATEGORIES = False

# Sitemap configuration
SITEMAP_INCLUDE_FILELESS_DIRS = True

# Enable pretty URLs (no .html extension)
PRETTY_URLS = True
STRIP_INDEXES = True

# Only build pages, not posts
POSTS = tuple()

# Timezone
TIMEZONE = "UTC"
