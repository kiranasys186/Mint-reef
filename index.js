'use strict';

function mintReef(base = '#2a9d8f', steps = 5) {
  if (typeof base !== 'string' || base.length !== 7 || !/^#[0-9a-f]{6}$/i.test(base)) {
    throw new TypeError('Base must be a six-digit hex color, like #2a9d8f.');
  }
  if (!Number.isInteger(steps) || steps < 2 || steps > 16) {
    throw new RangeError('Steps must be an integer from 2 to 16.');
  }

  const channels = [1, 3, 5].map(offset => parseInt(base.slice(offset, offset + 2), 16));
  return Array.from({ length: steps }, (_, index) => {
    const ratio = index / (steps - 1);
    return '#' + channels.map(channel =>
      Math.round(channel + (255 - channel) * ratio).toString(16).padStart(2, '0')
    ).join('');
  });
}

function parseStepCount(value = '5') {
  if (typeof value !== 'string' || value.length === 0 || /[^0-9]/.test(value)) {
    throw new RangeError('Steps must be an integer from 2 to 16.');
  }
  const steps = Number(value);
  if (!Number.isInteger(steps) || steps < 2 || steps > 16) {
    throw new RangeError('Steps must be an integer from 2 to 16.');
  }
  return steps;
}

module.exports = { mintReef, parseStepCount };

if (require.main === module) {
  try {
    const [base, count] = process.argv.slice(2);
    const palette = mintReef(base, parseStepCount(count));
    process.stdout.write(palette.join('\n') + '\n');
  } catch (error) {
    process.stderr.write(error.message + '\n');
    process.exitCode = 1;
  }
}
