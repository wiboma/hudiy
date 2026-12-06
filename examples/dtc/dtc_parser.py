import json
import os
import re

PREFIXES = ('P', 'C', 'B', 'U')
CATEGORIES = {
    'P': 'Powertrain',
    'C': 'Chassis',
    'B': 'Body',
    'U': 'Network',
}


def load_dtc_database(path=None):
    if path is None:
        path = os.path.join(os.path.dirname(__file__), 'dtc_codes.json')
    try:
        with open(path, 'r', encoding='utf-8') as f:
            return json.load(f)
    except OSError:
        return {}


def decode_dtc_bytes(b1, b2):
    if b1 == 0 and b2 == 0:
        return None
    prefix = PREFIXES[(b1 >> 6) & 0x03]
    d1 = (b1 >> 4) & 0x03
    d2 = b1 & 0x0F
    d3 = (b2 >> 4) & 0x0F
    d4 = b2 & 0x0F
    return f'{prefix}{d1:X}{d2:X}{d3:X}{d4:X}'


def _extract_pairs(hex_str, codes, seen, limit=None):
    added = 0
    for i in range(0, len(hex_str) - 3, 4):
        if limit is not None and added >= limit:
            break
        code = decode_dtc_bytes(int(hex_str[i:i + 2], 16),
                                int(hex_str[i + 2:i + 4], 16))
        if code and code not in seen:
            seen.add(code)
            codes.append(code)
            added += 1


def _parse_block(hex_str, header, codes, seen):
    start = hex_str.find(header)
    if start == -1:
        return
    payload = hex_str[start:]

    if len(payload) == 14:
        maybe_count = int(payload[2:4], 16)
        if maybe_count == 2 and payload[12:14] in ('00', '55', 'AA'):
            _extract_pairs(payload[4:12], codes, seen, 2)
        else:
            _extract_pairs(payload[2:14], codes, seen, 3)
        return

    if len(payload) < 4:
        return

    count = int(payload[2:4], 16)
    if count == 0:
        return

    data_start = 4
    expected_len = count * 4
    if data_start + expected_len <= len(payload):
        _extract_pairs(payload[data_start:data_start + expected_len], codes,
                       seen, count)
    else:
        _extract_pairs(payload[2:], codes, seen)


def parse_dtc_response(raw, header='43'):
    if not raw:
        return []

    header = header.upper()
    codes = []
    seen = set()
    isotp_buf = ''

    def flush_isotp():
        nonlocal isotp_buf
        if isotp_buf:
            _parse_block(isotp_buf, header, codes, seen)
            isotp_buf = ''

    for line in raw.upper().splitlines():
        line = re.sub(r'\s+', '', line).replace('SEARCHING...', '')
        if not line or 'NODATA' in line:
            continue

        if ':' in line:
            frame_idx, _, frame_data = line.partition(':')
            if frame_idx == '0':
                flush_isotp()
            isotp_buf += re.sub(r'[^0-9A-F]', '', frame_data)
            continue

        flush_isotp()
        cleaned = re.sub(r'[^0-9A-F]', '', line)
        if len(cleaned) <= 3:
            continue
        _parse_block(cleaned, header, codes, seen)

    flush_isotp()
    return codes


def describe_dtc(code, db):
    entry = db.get(code)
    if entry:
        return {
            'code': code,
            'name': entry.get('name', code),
            'description': entry.get('description', ''),
        }

    category = CATEGORIES.get(code[0], 'Unknown') if code else 'Unknown'
    return {
        'code': code,
        'name': f'{category} Fault',
        'description': f'No description found for {code}.',
    }
