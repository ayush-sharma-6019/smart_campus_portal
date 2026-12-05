import os

DIR = os.path.dirname(os.path.abspath(__file__))

with open(os.path.join(DIR, 'api.js'), 'r', encoding='utf-8') as f:
    api_content = f.read()

with open(os.path.join(DIR, 'data.js'), 'r', encoding='utf-8') as f:
    data_content = f.read()

with open(os.path.join(DIR, 'app.js'), 'r', encoding='utf-8') as f:
    app_content = f.read()

with open(os.path.join(DIR, 'styles.css'), 'r', encoding='utf-8') as f:
    css_content = f.read()

template = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Apex Smart Campus - Student Portal</title>
  
  <!-- Google Fonts: Plus Jakarta Sans -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />

  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
          },
          colors: {
            brand: {
              50: '#eef2ff',
              100: '#e0e7ff',
              200: '#c7d2fe',
              500: '#6366f1',
              600: '#4f46e5',
              700: '#4338ca',
            }
          }
        }
      }
    };
  </script>

  <!-- React 18, ReactDOM, and Babel Standalone for in-browser JSX compilation -->
  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script src="https://unpkg.com/@babel/standalone@7.24.0/babel.min.js"></script>

  <style>
""" + css_content + """
  </style>
</head>
<body class="bg-slate-50 text-slate-800 antialiased font-sans">
  <div id="root"></div>

  <!-- Frontend REST API Client (Express & MongoDB Atlas) -->
  <script>
""" + api_content + """
  </script>

  <!-- Initial Seed Data (Fallback & Defaults) -->
  <script>
""" + data_content + """
  </script>

  <!-- React Application Core Components & Level 1 Modules -->
  <script type="text/babel">
""" + app_content + """
  </script>
</body>
</html>
"""

output_path = os.path.join(DIR, 'index.html')
with open(output_path, 'w', encoding='utf-8') as f:
    f.write(template)

print(f"Generated index.html successfully at {output_path} ({len(template)} bytes)")
