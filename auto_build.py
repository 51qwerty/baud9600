import subprocess
import re
import os
import shutil

def run_nikola_build():
    """Runs nikola build and returns the result."""
    print("Running 'nikola build'...")
    return subprocess.run(["nikola", "build"], capture_output=True, text=True)


def run_pagefind():
    """Runs pagefind --site output to build the search index."""
    print("Running 'pagefind --site output'...")
    return subprocess.run(
        [os.path.expanduser("~/git/baud9600/nikola-env/bin/pagefind"), "--site", "output"],
        capture_output=True, text=True,
    )

def clean_and_reset():
    """Runs nikola clean and removes the .doit.db file."""
    print("Cleaning cache (nikola clean && rm .doit.db)...")
    subprocess.run(["nikola", "clean"], capture_output=True)
    
    try:
        os.remove(".doit.db")
        print("Removed .doit.db")
    except FileNotFoundError:
        pass

def detect_failing_file(output):
    """
    Scans the build output for known errors and returns a tuple of 
    (failing_cache_path, error_description) if found.
    """
    # 1. Check for Dependency Error
    dep_pattern = re.compile(r"ERROR:\s*Task\s*'(?:[^:]+:)?cache/([^']+)'\s*saving success:\s*Dependent file\s*'[^']+'\s*does not exist")
    dep_match = dep_pattern.search(output)
    if dep_match:
        return dep_match.group(1), "Dependency Date Error"

    # 2. Check for PlantUML Error
    if "PlantUML error" in output:
        # Nikola usually states the failing task before the traceback. 
        # Example: ERROR: Task 'render_posts:cache/pages/articles/modular-network-design.ru.html' failed
        task_pattern = re.compile(r"Task\s*'(?:[^:]+:)?cache/([^']+)'")
        task_match = task_pattern.search(output)
        
        if task_match:
            return task_match.group(1), "PlantUML Syntax Error"
        
        # Fallback if the exact 'Task' formatting is slightly different
        fallback_pattern = re.compile(r"cache/((?:pages|posts|articles)/[^\s']+)")
        fallback_match = fallback_pattern.search(output)
        if fallback_match:
            return fallback_match.group(1), "PlantUML Syntax Error (Fallback Match)"

    return None, None

def main():
    possible_extensions = ['.html', '.md', '.rst', '.txt']

    while True:
        result = run_nikola_build()

        if result.returncode == 0:
            print("\n✅ Nikola build completed successfully!")
            pf = run_pagefind()
            if pf.returncode == 0:
                print("\n✅ Pagefind index built successfully!")
            else:
                print(f"\n⚠️  Pagefind failed (build still succeeded):\n{pf.stderr[-500:]}")
            break

        # Combine stdout and stderr since Nikola might output to either
        output = result.stdout + "\n" + result.stderr

        # Use our detection function to find known errors
        failing_cache_path, error_type = detect_failing_file(output)
        
        if failing_cache_path:
            print(f"\n❌ Detected {error_type} on: {failing_cache_path}")

            # Parse out the base path and the language code
            # We look for <base>.<lang_code>.html 
            path_match = re.match(r"(.*)\.([a-z]{2}(?:-[A-Z]{2})?)\.[a-zA-Z0-9]+$", failing_cache_path)
            
            if not path_match:
                print(f"Could not parse language tag from {failing_cache_path}.")
                print("If this is the base English file failing, you have a syntax error in your source. Exiting to prevent infinite loop.")
                break

            base_path = path_match.group(1) # e.g., pages/articles/modular-network-design
            lang = path_match.group(2)      # e.g., ru

            # Find the actual English source file to figure out its extension
            english_source = None
            source_ext = None

            for ext in possible_extensions:
                potential_source = base_path + ext
                if os.path.exists(potential_source):
                    english_source = potential_source
                    source_ext = ext
                    break

            if english_source:
                target_translation_file = f"{base_path}.{lang}{source_ext}"
                
                print(f"Found base source: {english_source}")
                print(f"Replacing broken translation file: {target_translation_file}")
                
                # Copy English file over the broken localized file
                shutil.copy2(english_source, target_translation_file)
                
                # Clean up build artifacts before the next loop
                clean_and_reset()
                print("Retrying build...\n" + "-"*40)
            else:
                print(f"Could not find the base source file for '{base_path}' with any known extensions. Exiting.")
                break
        else:
            print("\n❌ Build failed with an unknown error.")
            print("Output snippet:")
            print("\n".join(output.strip().split("\n")[-15:]))
            break

if __name__ == "__main__":
    main()
