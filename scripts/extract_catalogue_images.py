"""Extract original catalogue photos onto white backgrounds for the DSS website.
Run from Website: python scripts/extract_catalogue_images.py
Requires: pymupdf, pillow. Source PDF remains unchanged.
"""
from pathlib import Path
import io
import json
import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT.parent / 'Catalogue' / 'DSS CATALOGUE 2025.pdf'
DEST = ROOT / 'public' / 'images'
WEBP_SIZE_LIMIT = 100_000
# Original embedded image references, verified against the catalogue pages.
ASSETS = {
    'hero-street-light': 136, 'solar-street-light': 247,
    'flood-light': 289, 'highbay': 423, 'cob-track': 427,
    'standard-street': 80, 'eco-street': 158, 'dob-street': 222,
    'sl-511': 167, 'sl-512': 177, 'sl-513': 189, 'sl-514': 201,
    'gm-series': 317, 'locking-series': 337, 'diamond-series': 356,
    'miami-series': 364, 'star-series': 381,
    'dob-linear-series': 402, 'dob-hybrid-series': 404,
    'factory': 35, 'diecast': 11, 'cnc': 10, 'powder-coating': 12,
    'inspection': 15,
    'manufacturing/power-press': 13, 'manufacturing/drilling': 8,
    'manufacturing/special-purpose-machines': 31, 'manufacturing/vmc-detail': 14,
    'industries/roads': 125, 'industries/industrial': 302,
    'industries/warehouse': 419, 'industries/sports': 408,
    'industries/commercial': 324, 'industries/public': 151,
}

def main():
    pdf = pymupdf.open(SOURCE)
    manifest = []
    for name, xref in ASSETS.items():
        page = next(p for p in pdf if any(i[0] == xref for i in p.get_images()))
        info = next(i for i in page.get_images() if i[0] == xref)
        image = Image.open(io.BytesIO(pdf.extract_image(xref)['image'])).convert('RGB')
        # PDF soft masks remove the photographic background around fixtures.
        if info[1]:
            mask = Image.open(io.BytesIO(pdf.extract_image(info[1])['image'])).convert('L')
            canvas = Image.new('RGB', image.size, 'white')
            canvas.paste(image, (0, 0), mask)
            image = canvas
        # Consistent breathing room for the product cards and hero stage.
        if name not in {'factory', 'diecast', 'cnc', 'powder-coating', 'inspection'} and not name.startswith(('industries/', 'manufacturing/')):
            canvas = Image.new('RGB', (image.width + 40, image.height + 40), 'white')
            canvas.paste(image, (20, 20))
            image = canvas
        target = DEST / f'{name}.webp'
        target.parent.mkdir(parents=True, exist_ok=True)
        with io.BytesIO() as buffer:
            image.save(buffer, format='WEBP', lossless=True, method=6)
            if buffer.tell() >= WEBP_SIZE_LIMIT:
                for quality in range(95, 19, -5):
                    buffer.seek(0)
                    buffer.truncate()
                    image.save(buffer, format='WEBP', quality=quality, method=6)
                    if buffer.tell() < WEBP_SIZE_LIMIT:
                        break
            if buffer.tell() >= WEBP_SIZE_LIMIT:
                raise ValueError(f'{name} does not fit the WebP size limit')
            target.write_bytes(buffer.getvalue())
        manifest.append({'file': f'/images/{name}.webp', 'source': SOURCE.name,
                         'pdfPage': page.number + 1, 'imageReference': xref,
                         'width': image.width, 'height': image.height})
    (DEST / 'catalogue-sources.json').write_text(json.dumps(manifest, indent=2) + '\n')
    print(f'Extracted {len(manifest)} catalogue images into {DEST}')

if __name__ == '__main__':
    main()
