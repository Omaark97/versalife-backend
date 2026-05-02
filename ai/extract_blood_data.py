import pytesseract
from PIL import Image
import re
import json
import cv2
import numpy as np
import sys


# Tesseract path
pytesseract.pytesseract.tesseract_cmd = r'C:\Program Files\Tesseract-OCR\tesseract.exe'

if len(sys.argv) > 1:
    image_path = sys.argv[1]
else:
    print("No image path provided.")
    sys.exit(1)


# Preprocess image
img_cv = cv2.imread(image_path)
gray = cv2.cvtColor(img_cv, cv2.COLOR_BGR2GRAY)
_, thresh = cv2.threshold(gray, 150, 255, cv2.THRESH_BINARY_INV)
processed_img = cv2.bitwise_not(thresh)

temp_path = 'processed_image.png'
cv2.imwrite(temp_path, processed_img)

# OCR config
custom_config = r'--oem 3 --psm 6'
image = Image.open(temp_path)
text = pytesseract.image_to_string(image, config=custom_config)


# Clean pre-text
text = text.replace("%", "^").replace("1043", "10^3").replace("10%6", "10^6")

# Core tests
base_tests = [
    "WBC", "RBC", "Hemoglobin", "Hematocrit", "MCV", "MCH", "MCHC",
    "RDW-CV", "Platelets", "MPV", "Neutrophil", "Lymphocyte", "Monocyte",
    "Eosinophil", "Basophil", "LIC"
]

# Build patterns: each test name + result only
valid_tests_patterns = []
for test in base_tests:
    if test in ["Neutrophil", "Lymphocyte", "Monocyte", "Eosinophil", "Basophil", "LIC"]:
        valid_tests_patterns.append(f"{test} ?[%^°]")
        valid_tests_patterns.append(f"{test} ?#")
    else:
        valid_tests_patterns.append(test)

# Regex: (Test name) + (value)
pattern = re.compile(
    r'(' + '|'.join(valid_tests_patterns) + r')'
    r'(?:\s+[A-Za-z]*)?'     # optional L/H letter
    r'.*?'                   # any junk between
    r'([\d.,]+)'             # the value (number)
)

def clean_ocr_value(raw):
    raw = raw.replace(',', '.')
    # Quick fix for numbers like 75 ➔ 7.5 (for Hemoglobin or similar)
    if len(raw) >= 2 and not '.' in raw:
        return raw[0] + '.' + raw[1:]
    return raw

results = {}

for line in text.splitlines():
    match = pattern.search(line)
    if match:
        raw_test_name = match.group(1).strip()
        value = clean_ocr_value(match.group(2).strip())

        # Clean test name symbols
        test_name = raw_test_name.replace('^', '%').replace('°', '%').replace('  ', ' ')

        if len(value) <= 1:
            print(f"[WARNING] Likely bad OCR for {test_name}: value='{value}'")

        results[test_name] = {"value": value}


print(json.dumps(results, indent=4))
