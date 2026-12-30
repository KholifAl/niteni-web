export interface EmvTlvField {
  tag: string;
  value: string;
}

/**
 * Standard CRC-16/CCITT-FALSE used by EMVCo / QRIS specification.
 */
export function crc16Ccitt(input: string): string {
  let crc = 0xffff;
  for (let i = 0; i < input.length; i++) {
    crc ^= input.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

/**
 * Parses top-level EMVCo TLV fields up to (excluding) the CRC field (tag 63).
 */
export function parseEmvTlv(payload: string): EmvTlvField[] {
  const fields: EmvTlvField[] = [];
  let cursor = 0;

  while (cursor + 4 <= payload.length) {
    const tag = payload.slice(cursor, cursor + 2);
    const lenStr = payload.slice(cursor + 2, cursor + 4);
    const len = parseInt(lenStr, 10);

    if (Number.isNaN(len) || len < 0 || cursor + 4 + len > payload.length) {
      break;
    }

    if (tag === '63') {
      break;
    }

    const value = payload.slice(cursor + 4, cursor + 4 + len);
    fields.push({ tag, value });
    cursor += 4 + len;
  }

  return fields;
}

function encodeTlv(tag: string, value: string): string {
  return `${tag}${String(value.length).padStart(2, '0')}${value}`;
}

/**
 * Builds a valid dynamic EMVCo QRIS payload string for the given Rupiah amount.
 * If amount <= 0, returns a static QRIS payload (tag 01 = 11, no tag 54).
 */
export function buildDynamicQris(basePayload: string, amount: number): string {
  const cleanAmount = Math.max(0, Math.floor(amount));
  const fields = parseEmvTlv(basePayload.trim());
  const output: EmvTlvField[] = [];
  let insertedAmount = false;

  for (const field of fields) {
    if (field.tag === '54') {
      continue;
    }

    if (field.tag === '01') {
      output.push({ tag: '01', value: cleanAmount > 0 ? '12' : '11' });
      continue;
    }

    if (field.tag === '58' && cleanAmount > 0 && !insertedAmount) {
      output.push({ tag: '54', value: String(cleanAmount) });
      insertedAmount = true;
    }

    output.push(field);
  }

  if (cleanAmount > 0 && !insertedAmount) {
    output.push({ tag: '54', value: String(cleanAmount) });
  }

  const body = output.map((f) => encodeTlv(f.tag, f.value)).join('') + '6304';
  return body + crc16Ccitt(body);
}
