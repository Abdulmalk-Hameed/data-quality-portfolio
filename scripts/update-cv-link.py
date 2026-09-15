from pathlib import Path
from pypdf import PdfReader, PdfWriter
from pypdf.generic import NameObject, TextStringObject

root = Path(__file__).resolve().parents[1]
target = root / 'public/downloads/Abdulmalik_Alhumaid_CV.pdf'
reader = PdfReader(target)
original_text = [p.extract_text() for p in reader.pages]
original_streams = [p.get_contents().get_data() for p in reader.pages]
writer = PdfWriter(clone_from=reader)
changed = 0
for page in writer.pages:
    for annotation in page.get('/Annots', []):
        action = annotation.get_object().get('/A')
        if action and 'cafe-data-quality-portfolio.abdalmalik1111118.chatgpt.site' in str(action.get('/URI', '')):
            action[NameObject('/URI')] = TextStringObject('https://abdulmalk-hameed.github.io/data-quality-portfolio/')
            changed += 1
if changed:
    with target.open('wb') as f:
        writer.write(f)
result = PdfReader(target)
assert [p.extract_text() for p in result.pages] == original_text
assert [p.get_contents().get_data() for p in result.pages] == original_streams
print(f'Updated {changed} portfolio link. All page content streams and text are unchanged.')
